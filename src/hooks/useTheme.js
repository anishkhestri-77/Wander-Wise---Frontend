import { useContext } from "react";
import { ThemeContext } from "../context/AuthContext";


const useTheme = () => useContext(ThemeContext);


export default useAuth;
