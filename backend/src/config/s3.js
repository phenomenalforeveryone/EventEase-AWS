const { S3Client } = require("@aws-sdk/client-s3");

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "ap-south-1"
});

const bucketName = process.env.S3_BUCKET;

module.exports = {
  s3Client,
  bucketName
};
