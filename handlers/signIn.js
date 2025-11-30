const {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
} = require("@aws-sdk/client-cognito-identity-provider");

const client = new CognitoIdentityProviderClient({
  region: process.env.REGION,
});
const CLIENT_ID = process.env.CLIENT_ID;

exports.signIn = async (event) => {
  const { email, password } = JSON.parse(event.body);
  const params = {
    ClientId: CLIENT_ID,
    AuthFlow: "USER_PASSWORD_AUTH",
    AuthParameters: {
      USERNAME: email,
      PASSWORD: password,
    },
  };
  try {
    const command = new InitiateAuthCommand(params);
    const response = await client.send(command);
    return {
      statusCode: 200,
      body: JSON.stringify({
        msg: "User signed in successfully",
        tokens: response.AuthenticationResult,
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        msg: "Error signing in user",
        error: error.message,
      }),
    };
  }
};
