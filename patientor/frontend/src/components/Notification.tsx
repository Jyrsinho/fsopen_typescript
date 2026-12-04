import type {AxiosError} from "axios";

interface NotificationProps {
    errors: AxiosError [];
}

const Notification = ({errors}: NotificationProps, ) => {

    if (errors.length === 0  ) {
        return null;
    }

    return (
        <div>
            {errors.map(((e, index) => <p style={{color: 'red'}} key={`error${index}`}>{e.message}</p>))}
        </div>
    );
};

export default Notification;