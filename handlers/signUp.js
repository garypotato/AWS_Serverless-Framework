const {
  CognitoIdentityProviderClient,
  SignUpCommand,
} = require("@aws-sdk/client-cognito-identity-provider");
const UserModal = require("../models/userModel");
const client = new CognitoIdentityProviderClient({
  region: process.env.REGION,
});

const CLIENT_ID = process.env.CLIENT_ID;

exports.signUp = async (event) => {
  const { email, fullName, password } = JSON.parse(event.body);
  const params = {
    ClientId: CLIENT_ID,
    Username: email,
    Password: password,
    UserAttributes: [
      { Name: "name", Value: fullName },
      { Name: "email", Value: email },
    ],
  };
  try {
    const command = new SignUpCommand(params);
    await client.send(command);
    await new UserModal(email, fullName).save();

    return {
      statusCode: 200,
      body: JSON.stringify({
        msg: "Account created successfully. Please check your email for the confirmation code.",
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        msg: "Error signing up user",
        error: error.message,
      }),
    };
  }
};
