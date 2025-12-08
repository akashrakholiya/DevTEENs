const adminAuth = (req, res, next)=>{
    console.log("Inside admin AUTH");
    const token = 'admin-access'
    const isAdminAuthorised = token === 'admin-access';

    if(!isAdminAuthorised)
    {
        res.status(401).send("You are not ADMIN!, please don't request...");
    } else
    {
        next();
    }
};

const userAuth = (req, res, next)=>{
    console.log("Inside User AUTH");
    const token = 'user-access'
    const isUserAuthorised = token === 'user-access';

    if(!isUserAuthorised)
    {
        res.status(401).send("You are not varified USER!, please Login First...");
    } else
    {
        next();
    }
};

module.exports = {
    adminAuth,
    userAuth
}