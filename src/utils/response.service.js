
const rejectResponse = (res, statusCode, resMessage, resStatus, resData) => {
    return res.status(statusCode).json({ message: resMessage, status: resStatus, data: resData });
}

module.exports = rejectResponse;