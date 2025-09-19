import { useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux'
import {fetchUsers} from "./userSlice"

function App(){

const dispatch = useDispatch();
const {data,loading,error} =useSelector((state) => state.users);

useEffect(() => {
  dispatch(fetchUsers());

},[dispatch]);
}