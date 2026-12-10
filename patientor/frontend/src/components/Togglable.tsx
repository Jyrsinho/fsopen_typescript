import * as React from "react";

interface TogglableProps extends React.PropsWithChildren {
    buttonLabel: string
}


//TODO pitää käyttää useImperativeHandlea, että tota visible attribuuttia voidaan muokata komponentin ulkopuolelta
const Togglable = (props: TogglableProps) => {

    const [visible, setVisible] = React.useState(false);

    if (!visible)  return (
        <button onClick={() => setVisible(true) } >{props.buttonLabel}</button>
    );


    return (
        <>
            {props.children}
        </>
    );
};

export default Togglable;