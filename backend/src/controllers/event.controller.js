
const Event = require("../models/Event");
const User = require("../models/User");

const {
  uploadToS3,
  deleteFromS3,
  addPosterUrl
} = require("../services/s3.service");

// Parse tags sent as JSON or comma-separated text
const parseTags = (tags) => {
  if (!tags) return [];

  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean);
  }

  try {
    const parsed = JSON.parse(tags);

    if (Array.isArray(parsed)) {
      return parsed.map((tag) => String(tag).trim()).filter(Boolean);
    }
  } catch {
    // Fall back to comma-separated tags
  }

  return String(tags)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
};

// Create a new event
exports.createEvent = async (req, res) => {
  let uploadedPoster = "";

  try {
    const user = await User.findById(req.user._id);

    if (
      !user ||
      user.role !== "organizer" ||
      user.organizerStatus !== "approved"
    ) {
      return res.status(403).json({
        success: false,
        message: "Only approved organizers can create events."
      });
    }

    const {
      title,
      description,
      category,
      tags,
      venue,
      location,
      startDate,
      endDate,
      ticketPrice,
      capacity
    } = req.body;

    if (
      !title?.trim() ||
      !description?.trim() ||
      !category ||
      !venue?.trim() ||
      !location?.trim() ||
      !startDate ||
      !endDate ||
      ticketPrice === undefined ||
      capacity === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required event details."
      });
    }

    if (
      isNaN(Date.parse(startDate)) ||
      isNaN(Date.parse(endDate)) ||
      new Date(endDate) <= new Date(startDate)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid event dates."
      });
    }

    if (
      !Number.isFinite(Number(ticketPrice)) ||
      !Number.isInteger(Number(capacity)) ||
      Number(ticketPrice) < 0 ||
      Number(capacity) < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket price or capacity."
      });
    }

    if (req.file) {
      uploadedPoster = await uploadToS3(req.file);
    }

    const event = await Event.create({
      title: title.trim(),
      description: description.trim(),
      category,
      tags: parseTags(tags),
      poster: uploadedPoster,
      organizer: user._id,
      venue: venue.trim(),
      location: location.trim(),
      startDate,
      endDate,
      ticketPrice: Number(ticketPrice),
      capacity: Number(capacity),
      availableSeats: Number(capacity),
      approvalStatus: "pending"
    });

    const eventWithPoster = await addPosterUrl(event);

    return res.status(201).json({
      success: true,
      message: "Event submitted for admin approval.",
      event: eventWithPoster
    });
  } catch (error) {
    if (uploadedPoster) {
      await deleteFromS3(uploadedPoster).catch((deleteError) => {
        console.error("S3 cleanup failed:", deleteError.message);
      });
    }

    console.error("Create event error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create event.",
      error: error.message
    });
  }
};

// Get all approved events with search, filters and pagination
exports.getEvents = async (req, res) => {
  try {
    const {
      search,
      category,
      location,
      sort = "date",
      page = 1,
      limit = 9
    } = req.query;

    const filter = {
      approvalStatus: "approved",
      status: { $ne: "cancelled" }
    };

    if (category) filter.category = category;

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (search) {
      filter.$text = { $search: search };
    }

    const sortOptions = {
      date: { startDate: 1 },
      newest: { createdAt: -1 },
      priceLow: { ticketPrice: 1 },
      priceHigh: { ticketPrice: -1 }
    };

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(50, Math.max(1, Number(limit) || 9));

    const [events, total] = await Promise.all([
      Event.find(filter)
        .populate("organizer", "name")
        .sort(sortOptions[sort] || sortOptions.date)
        .skip((currentPage - 1) * pageLimit)
        .limit(pageLimit),
      Event.countDocuments(filter)
    ]);

    const eventsWithPosters = await Promise.all(
      events.map((event) => addPosterUrl(event))
    );

    return res.status(200).json({
      success: true,
      count: events.length,
      total,
      page: currentPage,
      totalPages: Math.ceil(total / pageLimit),
      events: eventsWithPosters
    });
  } catch (error) {
    console.error("Get events error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch events.",
      error: error.message
    });
  }
};

// Get one approved event
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      approvalStatus: "approved"
    }).populate("organizer", "name");

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found."
      });
    }

    return res.status(200).json({
      success: true,
      event: await addPosterUrl(event)
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch event.",
      error: error.message
    });
  }
};

// Update an event owned by the organizer
exports.updateEvent = async (req, res) => {
  let uploadedPoster = "";

  try {
    const event = await Event.findOne({
      _id: req.params.id,
      organizer: req.user._id
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or access denied."
      });
    }

    // Keep the existing poster reference before replacing it
    const oldPoster = event.poster;

    const allowedFields = [
      "title",
      "description",
      "category",
      "venue",
      "location",
      "startDate",
      "endDate",
      "ticketPrice",
      "capacity"
    ];

    const updates = req.body || {};

    allowedFields.forEach((field) => {
      if (updates[field] !== undefined) {
        event[field] =
          typeof updates[field] === "string"
            ? updates[field].trim()
            : updates[field];
      }
    });

    if (updates.tags !== undefined) {
      event.tags = parseTags(updates.tags);
    }

    // Upload a replacement poster to S3 when provided
    if (req.file) {
      uploadedPoster = await uploadToS3(req.file);
      event.poster = uploadedPoster;
    }

    if (
      !event.title ||
      !event.description ||
      !event.category ||
      !event.venue ||
      !event.location
    ) {
      if (uploadedPoster) {
        await deleteFromS3(uploadedPoster).catch(() => {});
      }

      return res.status(400).json({
        success: false,
        message: "Please provide all required event details."
      });
    }

    if (
      isNaN(new Date(event.startDate).getTime()) ||
      isNaN(new Date(event.endDate).getTime()) ||
      new Date(event.endDate) <= new Date(event.startDate)
    ) {
      if (uploadedPoster) {
        await deleteFromS3(uploadedPoster).catch(() => {});
      }

      return res.status(400).json({
        success: false,
        message: "Please provide valid event dates."
      });
    }

    if (
      !Number.isFinite(Number(event.ticketPrice)) ||
      !Number.isInteger(Number(event.capacity)) ||
      Number(event.ticketPrice) < 0 ||
      Number(event.capacity) < 1
    ) {
      if (uploadedPoster) {
        await deleteFromS3(uploadedPoster).catch(() => {});
      }

      return res.status(400).json({
        success: false,
        message: "Invalid ticket price or capacity."
      });
    }

    await event.save();

    // Delete the previous S3 poster only after the database save succeeds
    if (req.file && oldPoster) {
      await deleteFromS3(oldPoster).catch((error) => {
        console.error("Old poster deletion failed:", error.message);
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event updated successfully.",
      event: await addPosterUrl(event)
    });
  } catch (error) {
    // Clean up a newly uploaded object if the update fails
    if (uploadedPoster) {
      await deleteFromS3(uploadedPoster).catch((deleteError) => {
        console.error("New poster cleanup failed:", deleteError.message);
      });
    }

    console.error("Update event error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update event.",
      error: error.message
    });
  }
};

// Delete an event owned by the organizer
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      organizer: req.user._id
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found or access denied."
      });
    }

    const poster = event.poster;

    await Event.findByIdAndDelete(event._id);

    if (poster) {
      await deleteFromS3(poster).catch((error) => {
        console.error("Poster deletion from S3 failed:", error.message);
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully."
    });
  } catch (error) {
    console.error("Delete event error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete event.",
      error: error.message
    });
  }
};

// Get events created by the logged-in organizer
exports.getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({
      organizer: req.user._id
    }).sort({ createdAt: -1 });

    const eventsWithPosters = await Promise.all(
      events.map((event) => addPosterUrl(event))
    );

    return res.status(200).json({
      success: true,
      count: events.length,
      events: eventsWithPosters
    });
  } catch (error) {
    console.error("Get my events error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch your events.",
      error: error.message
    });
  }
};
