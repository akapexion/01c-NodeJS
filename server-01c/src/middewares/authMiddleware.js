const salaryLogic = (req, res, next) => {
    const salary = req.query.salary;
    if(!salary){
        res.send("No Salary Provided");
    }
    else if(salary < 5000){
        res.send("Salary Provided but below 5K");
    }
    else {
        next();
    }
}

export default salaryLogic;