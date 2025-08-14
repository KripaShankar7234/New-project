/// Date:08/08/2025


///mongodb -nosqul-document based-jso kind
    //nosqul database-4 types
    // document based, graph based, key value, column based
    // document - mongodb
    //graph based-graphql
    // key value-redis
    //column based-apache

    ///nosqul- no need to follow tabular structure
    // no need to secheme maintane
    // normalization- table
    //scale


    //why mongodb ?

    //creation of data 
    const user=new User({name:"ABC",age:18});
    User.save(); //save in db
    //find all
    User.find().then(users=>console.log(users));


    //find by condition 
    User.find({age:{$gt:18}}).then(users=>console.log(users));
    //age>18 find ({age})-age 18

   //  /$gt ,$in ,$lt, $or,$and, $lte,$gte
0
   //update
   User.updateOne({name:"ABC"},{$set:{age:21}});  //update one

   //updateMany
   User.updateOne({age:{$gt:18}},{$set:{name:"XYZ"}})

   //delete

   User.deleteOne({name:"ABC"})

   //deleteMany
   User.deleteMany({age:{$gt:18}},{$set:{name:"XYZ"}})
