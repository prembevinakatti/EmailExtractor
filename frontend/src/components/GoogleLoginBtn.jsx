import { useGoogleLogin } from "@react-oauth/google"

export default function GoogleLoginBtn({ setToken }) {

  const login = useGoogleLogin({
    scope: "https://www.googleapis.com/auth/gmail.readonly",

    onSuccess: (tokenResponse) => {
      setToken(tokenResponse.access_token)
    },

    onError: () => console.log("Login Failed")
  })

  return (
    <button
      onClick={() => login()}
      className="flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-lg shadow hover:shadow-md border transition"
    >
      <img
        src="https://developers.google.com/identity/images/g-logo.png"
        alt="google"
        className="w-5 h-5"
      />
      Sign in with Google
    </button>
  )
}