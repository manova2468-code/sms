

const errorHandler = (err,req,res,next) => {
 console.log(err.message);
 const statuscode=err.statuscode|| 500;
 res.status(statuscode).json(
    {"message":err.message||"Internal server error" ,
        "success":false})
}

export default errorHandler;