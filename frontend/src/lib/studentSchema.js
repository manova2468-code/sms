import {z} from "zod";
const clean=(text)=>text.replace(/[<>]/g,"");

const studentSchema = z.object({
  
  name: z.coerce
  .string()
  .min(3," Name must be atleast 3 character")
  .max(100,"max of 100 character")
  .trim().regex(/^[A-Za-z .]+$/,"Invalid Name")
  .transform(clean),

  email: z.string()
  .transform(clean),

  age: z.coerce
  .number({message: "Age must be a number"})
  .int("Age must be an integer")
  .min(16,"Minimum age is 16")
  .max(60,"Maximum age is 60"),
  course:z
  .enum(["CSE","IT","ECE","MECH"],{message:"Select a valid course"}),
});  
export default studentSchema;
