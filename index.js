const express=require('express');
const dotenv=require('dotenv');
const cors=require('cors');
const connectDB=require('./config/db');

const authRoutes=require('./routes/authRoutes');
const fdRoutes=require('./routes/fdRoutes');
const adminRoutes=require('./routes/adminRoutes');
const transactionRoutes=require('./routes/transactionRoutes');
const loanRoutes=require('./routes/loadRoutes');

dotenv.config();//Reads key-value pairs from a .env file andInjects them into process.env

connectDB();
const app=express();
app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/fd', fdRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/loans', loanRoutes);

<<<<<<< HEAD
app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
});
=======
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.error("Connection Error:", err));


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    }
});


const User = mongoose.model("User", userSchema);



app.post("/users", async (req, res) => {
    try {
        const { name, email } = req.body;

        const newUser = new User({ name, email });
        await newUser.save();

        res.status(201).json({
            message: "User saved successfully",
            data: newUser
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
>>>>>>> 1f4d15c2787d0af576854ac8b00988cadf6ba806
