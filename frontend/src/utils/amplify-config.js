import { Amplify } from "aws-amplify";

const amplifyConfig = {
  Auth: {
    region: "us-east-1",
    userPoolId: "us-east-1_FSrOAgYL8", // 🔹 Replace with your real Cognito User Pool ID
    userPoolWebClientId: "440v2dugh18q9h85mdvlqnc66a", // 🔹 Replace with your real App Client ID
    mandatorySignIn: true,
    authenticationFlowType: "USER_PASSWORD_AUTH",
  },
  API: {
    endpoints: [
      {
        name: "InventoryAPI",
        endpoint: "https://c43eqxuonf.execute-api.us-east-1.amazonaws.com/dev",
        region: "us-east-1",
      },
    ],
  },
};

// Initialize Amplify globally
Amplify.configure(amplifyConfig);

export default amplifyConfig;
