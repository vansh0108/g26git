const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users", require("./routes/user_routes"));
app.get('/', (req, res) => {
  res.json({ message: 'ok' });
});

app.use("/api/blogs", require("./routes/blog_routes"));

mongoose.connect('mongodb://localhost:27017/mydatabase')
.then(() => {
  console.log('Connected to MongoDB');
})
.catch(err => {
  console.error('Failed to connect to MongoDB', err);
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});