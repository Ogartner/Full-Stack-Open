const Notification = ({ message, type }) => {
    if (!message) return null;
    let messageStyle = "";
    if (type === "success") {
        messageStyle = "border-green-500 text-green-500";
    } else if (type === "error") {
        messageStyle = "border-red-500 text-red-500";
    }
    return (
        <div className={`m-3 w-full border-4 rounded-2xl p-3 ${messageStyle}`}>
            <h2 className="font-extrabold text-3xl">{message}</h2>
        </div>
    );
};

export default Notification;
