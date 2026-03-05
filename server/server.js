const express = require("express");
const path = require("path");
const app = express();
const port = 8080;

const logRoutes = (res, req, next) => {
  const time = new Date().toLocaleString();
  console.log(`${req.method}: ${req.originalUrl} - ${time}`);
  next();
};

const pathToFrontend = path.join(__dirname, "../frontend/dist");

const serverStatic = express.static(pathToFrontend);

app.use(logRoutes);
app.use(serverStatic);

const getRouteToList = (res, req, next) => {
  res.send({ message: "This is where the list would be" });
};

const getRouteToImages = (res, req, next) => {
  res.send({ message: "This is where the images would be" });
};

app.get("/api/list", getRouteToList);
app.get("/api/images", getRouteToImages);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
