import type {FC} from "react";

type ButtonInfo = {
    label: string;
    onClick: () => void;
    disabled: boolean;
}


const Button: FC<ButtonInfo> = ({label, onClick, disabled}) => {
  return (
    <div>
        <button onClick={onClick} disabled={disabled}>{label}</button>
    </div>
  )
}

export default Button