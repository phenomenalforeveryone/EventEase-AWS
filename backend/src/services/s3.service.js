const {
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand
} = require("@aws-sdk/client-s3");

const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const { s3Client, bucketName } = require("../config/s3");

const crypto = require("crypto");
const path = require("path");

const uploadToS3 = async (file) => {
  const extension = path.extname(file.originalname).toLowerCase();

  const key = `event-posters/${crypto.randomUUID()}${extension}`;

  await s3Client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype
    })
  );

  return `s3://${bucketName}/${key}`;
};

const getPosterUrl = async (poster) => {
  if (!poster) return "";

  // Preserve existing local image paths
  if (poster.startsWith("/uploads/")) {
    return poster;
  }

  // Preserve any existing external image URLs
  if (poster.startsWith("http")) {
    return poster;
  }

  if (!poster.startsWith("s3://")) {
    return poster;
  }

  const key = poster.replace(`s3://${bucketName}/`, "");

  return getSignedUrl(
    s3Client,
    new GetObjectCommand({
      Bucket: bucketName,
      Key: key
    }),
    { expiresIn: 3600 }
  );
};

const deleteFromS3 = async (poster) => {
  if (!poster || !poster.startsWith("s3://")) return;

  const key = poster.replace(`s3://${bucketName}/`, "");

  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key
    })
  );
};

const addPosterUrl = async (event) => {
  if (!event) return event;

  const data = event.toObject
    ? event.toObject()
    : { ...event };

  data.poster = await getPosterUrl(data.poster);

  return data;
};

module.exports = {
  uploadToS3,
  getPosterUrl,
  deleteFromS3,
  addPosterUrl
};
