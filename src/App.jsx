import "./App.css";

import Heading from "./components/Heading";
import FirstName from "./components/FirstName";
import LastName from "./components/LastName";
import Birthday from "./components/Birthday";
import Email from "./components/Email";
import Mobile from "./components/Mobile";
import Gender from "./components/Gender";
import Address from "./components/Address";
import City from "./components/City";
import PinCode from "./components/PinCode";
import State from "./components/State";
import Country from "./components/Country";
import Hobbies from "./components/Hobbies";
import Qualification from "./components/Qualification";
import Course from "./components/Course";
import Buttons from "./components/Buttons";
import BackHome from "./components/BackHome";

export default function App() {
  return (
    <>
      <Heading />

      <form>
        <table>
          <tbody>
            <FirstName />
            <LastName />
            <Birthday />
            <Email />
            <Mobile />
            <Gender />
            <Address />
            <City />
            <PinCode />
            <State />
            <Country />
            <Hobbies />
            <Course />
          </tbody>
        </table>

        <Qualification />

        <Buttons />
      </form>


<br/>
<br/>

      <BackHome />
    </>
  );
}