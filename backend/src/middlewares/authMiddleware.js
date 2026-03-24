import jwt from "jsonwebtoken";

function authMiddleware(req, res, next) {
    // Get token from cookies:
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Token missing" });
    }

    // Verify token:
    try {
        // Decode token:
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Attach user ID to request object:
        req.userId = decoded.userId;

        // Proceed to the next middleware or route handler:
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}

export default authMiddleware;