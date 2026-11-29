export const getCurrentUser = async (req, res) => {
  try {
    res.status(200).json({ data: req.user });
  } catch (error) {
    res.status(500).json({ message: `User retrivel error${error.message}` });
  }
};
