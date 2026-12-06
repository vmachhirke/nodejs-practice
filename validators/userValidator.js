import validator from "validator";

const userinput = ["userName", "email", "password", "phoneNumber"];

function validateUser(req, res ,next) {
  const data = req.body
  // 1. Fields missing
  const allPresent = userinput.every((k) => Object.keys(data).includes(k));
  if (!allPresent) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // 2. Username alphanumeric
  if (!validator.isAlphanumeric(data.userName)) {
    return res.status(400).json({ message: "Username must be alphanumeric" });
  }

  // 3. Username length
  if (!validator.isLength(data.userName, { min: 4, max: 20 })) {
    return res.status(400).json({ message: "Username must be 4-20 characters" });
  }

  // 4. Email
  if (!validator.isEmail(data.email)) {
    return res.status(400).json({ message: "Invalid email" });
  }

  // 5. Password
  if (!validator.isStrongPassword(data.password, {
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1
  })) {
    return res.status(400).json({ message: "Password must be strong" });
  }

  // 6. Phone
  if (!validator.isMobilePhone(data.phoneNumber, "en-IN")) {
    return res.status(400).json({ message: "Invalid phone number" });
  }
  next()
}


export default validateUser;