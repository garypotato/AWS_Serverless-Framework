const { DynamoDBClient, PutItemCommand } = require("@aws-sdk/client-dynamodb");
const crypto = require("crypto");

const TABEL_NAME = "Users";

const dynamoDBClient = new DynamoDBClient({ region: process.env.REGION });

class UserModal {
  constructor(email, fullName) {
    this.userId = crypto.randomUUID();
    this.email = email;
    this.fullName = fullName;
    this.state = "";
    this.city = "";
    this.locality = "";
    this.createdAt = new Date().toISOString();
  }

  async save() {
    const params = {
      TableName: TABEL_NAME,
      Item: {
        userId: { S: this.userId },
        email: { S: this.email },
        fullName: { S: this.fullName },
        state: { S: this.state },
        city: { S: this.city },
        locality: { S: this.locality },
        createdAt: { S: this.createdAt },
      },
    };

    try {
      const command = new PutItemCommand(params);
      await dynamoDBClient.send(command);
    } catch (error) {
      console.error("Error saving user:", error);
      throw error;
    }
  }
}

module.exports = UserModal;
