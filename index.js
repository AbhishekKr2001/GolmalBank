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


app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
});
