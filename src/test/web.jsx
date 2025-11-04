import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "typeface-roboto";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import { faHeartPulse } from "@fortawesome/free-solid-svg-icons";
import heroImage from "../hero-image2.png";
import watchOne from "../w1.png";
import { faChartLine } from "@fortawesome/free-solid-svg-icons";
import { faDroplet } from "@fortawesome/free-solid-svg-icons";
import { faBed } from "@fortawesome/free-solid-svg-icons";
import watch2 from "../r2.png";
import moon from "../moon.jpg";
import brand02 from "../brandOne.png";
import brand03 from "../brandTwo.png";
import brand01 from "../brandThree.png";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import smallImage from "../smallWatch.jpg";
import sideWatch from "../sideWatch.jpg";
import backWatch from "../backgroundWatch.jpg";

function backgroundImageContact() {
  <img src={backWatch} className="w-full h-full" />;
}

function SideWatch() {
  return <img src={sideWatch} className=" h-full w-[560px]" />;
}

function SmallImage() {
  return <img src={smallImage} className="w-[120px] h-[70px] rounded" />;
}

function BrandImageOne() {
  return (
    // eslint-disable-next-line jsx-a11y/img-redundant-alt
    <img
      src={brand01}
      alt="My Image"
      className="w-[300px] h-[350px] justify-center"
    />
  );
}

function BrandImageTwo() {
  return (
    // eslint-disable-next-line jsx-a11y/img-redundant-alt
    <img
      src={brand02}
      alt="My Image"
      className="w-[300px] h-[350px] justify-center"
    />
  );
}

function BrandImageThree() {
  return (
    // eslint-disable-next-line jsx-a11y/img-redundant-alt
    <img
      src={brand03}
      alt="My Image"
      className="w-[300px] h-[350px] justify-center"
    />
  );
}

function MoonImage() {
  return (
    // eslint-disable-next-line jsx-a11y/img-redundant-alt
    <img src={moon} alt="My Image" className="w-screen h-auto justify-bottom" />
  );
}

function WatchImageTwo() {
  return (
    // eslint-disable-next-line jsx-a11y/img-redundant-alt
    <img src={watch2} alt="My Image" className="w-[400px] justify-center" />
  );
}
function ImageComponent() {
  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <img src={heroImage} className=" max-h-[600px] w-screen" />
  );
}
function WatchImageOne() {
  return (
    // eslint-disable-next-line jsx-a11y/img-redundant-alt
    <img
      src={watchOne}
      alt="My Image"
      className="w-[400px] h-auto justify-center"
    />
  );
}

function HeartIcon() {
  return (
    <FontAwesomeIcon
      icon={faHeartPulse}
      className="text-red-600 bg-gray-700 rounded-full p-3 "
    />
  );
}

function ClockIcon() {
  return (
    <FontAwesomeIcon
      icon={faClock}
      className="text-lime-400 font-bold text-2xl hover:text-yellow-400"
    />
  );
}

function ClockIcon2() {
  return (
    <FontAwesomeIcon icon={faClock} className="font-bold text-4xl text-white" />
  );
}

function ECGIcon() {
  return (
    <FontAwesomeIcon
      icon={faChartLine}
      className="text-yellow-400 bg-gray-700 rounded-full p-3 "
    />
  );
}
function BloodIcon() {
  return (
    <FontAwesomeIcon
      icon={faDroplet}
      className="text-blue-400 bg-gray-700 rounded-full p-3"
    />
  );
}
function SleepIcon() {
  return (
    <FontAwesomeIcon
      icon={faBed}
      className="text-green-400 bg-gray-700 rounded-full p-3 "
    />
  );
}

<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
></link>;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white font-poppins px-4">
      <div className="flex h-16 items-center justify-between bg-gray-900 px-6">
        {/* Logo */}
        <div className="flex items-center justify-between">
          <ClockIcon className="h-6 w-6" />
          <span className="font-roboto text-2xl font-bold">Storm Watch</span>
        </div>

        {/*Button (Desktop) */}
        <div className="hidden sm:block">
          <ul className="text-white text-lg flex flex-row space-x-8 text-roboto">
            <li>
              <a href="#" className=" hover:text-yellow-400">
                Home
              </a>
            </li>
            <li>
              <a href="#" className=" hover:text-yellow-400">
                Brand Experiences
              </a>
            </li>
            <li>
              <a href="#" className=" hover:text-yellow-400">
                User Manual
              </a>
            </li>
            <li>
              <a href="#" className=" hover:text-yellow-400">
                Guarantee
              </a>
            </li>
            <li>
              <a href="#" className=" hover:text-yellow-400">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-4 text-3xl block sm:hidden"
        >
          {isOpen ? (
            <XMarkIcon className="h-6 w-6 text-white" />
          ) : (
            <Bars3Icon className="h-6 w-6 text-white" />
          )}
        </button>

        <div className="flex rounded bg-lime-400 text-black hover:bg-yellow-400 w-auto p-2 h-auto justify-center font-semibold text-lg">
          <button>Pre-order-$1900</button>
        </div>
      </div>

      {/*Button (mobile) */}
      <div className={`${isOpen ? "block" : "hidden"} sm:hidden pb-3`}>
        <ul className="text-white text-lg flex flex-col space-y-4 text-roboto bg-gray-900">
          <li>
            <a href="#" className=" hover:text-yellow-400">
              Home
            </a>
          </li>
          <li>
            <a href="#" className=" hover:text-yellow-400">
              Brand Experiences
            </a>
          </li>
          <li>
            <a href="#" className=" hover:text-yellow-400">
              User Manual
            </a>
          </li>
          <li>
            <a href="#" className=" hover:text-yellow-400">
              Guarantee
            </a>
          </li>
          <li>
            <a href="#" className=" hover:text-yellow-400">
              Contact Us
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const Header = () => {
  return (
    <div className="bg-black text-white pt-10 pb-0 font-roboto" id="hero">
      <h4 className=" text-lime-400 text-center text-2xl font-roboto px-3">
        Smart Watch
      </h4>
      <h2 className="text-center text-6xl font-family-roboto">STORM PRO</h2>

      <div className="flex justify-center">
        <ImageComponent />
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div
      className="bg-black text-white pt-10 pb-0 text-roboto flex flex-col md:flex-row items-center justify-between p-8 md:p-16"
      id="brandExperience"
    >
      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
        <WatchImageOne />
      </div>

      <div className="md:w-1/2 space-y-6">
        <h2 className="text-5xl p-2">
          Battery <span className="text-lime-400">Life</span> for Days
        </h2>
        <p className="text-lg text-gray-300 p-2">
          When you're on the second day of backpacking trip, the final leg
          triathlon, or driving along a coral reef, the last thing you want to
          <br /> think about is running out of battery. With longer battery life
          than ever. you can take on almost anything and have energy to spare{" "}
        </p>

        <div className="space-y-2 font-sans flex flex-col md:flex-row items-center justify-between">
          <p className="text-xl font-semibold p-2">
            Up to <br />
            <span className="text-3xl font-sans text-lime-400 hover:text-yellow-400">
              36 hours
            </span>
            <br /> of normal use
          </p>
          <p className="text-xl font-semibold p-2">
            Up to <br />
            <span className="text-3xl font-sans text-lime-400 hover:text-yellow-400">
              60 hours
            </span>
            <br /> on low power settings
          </p>
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <div>
      <div
        className="bg-black text-white text-roboto h-auto pt-8 flex flex-col text-roboto"
        id="features"
      >
        <div className="bg-black text-5xl text-white text-roboto flex justify-center">
          <h1 className="mt-3 pb-3">
            Power <span className="text-lime-400">Health</span> Feature
          </h1>
        </div>

        <div className="flex flex-row justify-center">
          {/* features 1 and 2 */}
          <div className="flex flex-row items-center">
            {/* icons */}
            <div className="flex flex-col space-y-[140px] max-h-full mb-12 ml-6">
              <HeartIcon />
              <ECGIcon />
            </div>
            {/* text */}
            <div className="flex flex-col space-y-[90px] ml-8 mb-8">
              <div>
                <h2 className="text-xl font-semibold">Heart Rate Monitoring</h2>
                <p className="text-gray-300">
                  Keep track of your heart health with <br />
                  real-time monitoring and alerts.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-semibold">ECG Monitoring</h2>
                <p className="text-gray-300">
                  Get an ECG reading anytime, anywhere,
                  <br /> and share it with your doctor.
                </p>
              </div>
            </div>
          </div>
          <div className="hidden justify-center md:block">
            {/*image*/}
            <WatchImageTwo />
          </div>
          {/* features 3 and 4 */}
          <div className="flex flex-row items-center ml-8">
            {/* icons */}
            <div className="flex flex-col space-y-[150px] max-h-full mb-10">
              <BloodIcon />
              <SleepIcon />
            </div>
            {/* text */}
            <div className="flex flex-col space-y-[80px] ml-8 mb-4 align-items-center mt-1">
              <div>
                <h2 className="text-xl font-semibold ">Blood Oxygen</h2>
                <p className="text-gray-300 justify-center">
                  Get readings of your blood oxygen for <br /> insights into an
                  important indicator of <br /> your overall wellness
                </p>
              </div>
              <div>
                <h2 className="text-xl font-semibold">Sleep Tracking</h2>
                <p className="text-gray-300 justify-center">
                  Keep track of your sleep, see how <br />
                  much time you spend in three sleep
                  <br /> stages: REM,Core and Deep
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MoonImage />
    </div>
  );
};

const Performance = () => {
  return (
    <div
      className="bg-black text-white text-roboto h-full p-16 flex flex-col"
      id="performance"
    >
      {/*header*/}
      <div className="flex flex-row space-x-20 ">
        {/*title*/}
        <div className="flex w-1/2 justify-center">
          <h2 className="text-4xl font-earthlight">
            Designed for Versatility <br /> performance and
          </h2>
        </div>
        {/*details*/}
        <div className="flex w-1/2 justify-center">
          <p className="text-gray-400">
            Find strength in numbers.Making progress as an athlete <br />{" "}
            require accurate data and insights.Updates to the Workout app <br />{" "}
            like new metrics and views give you all the information you need{" "}
            <br /> to be and beat your best
          </p>
        </div>
      </div>
      {/*brands*/}
      <div className="flex flex-row space-x-10  justify-center">
        {/*brand-01*/}
        <div className="flex flex-col w-1/3 text-center">
          <div className=" flex justify-center">
            <BrandImageOne />
          </div>

          <h4 className="text-2xl">Alpine Loop</h4>
          <h4 className="text-2xl font-bold text-lime-400">$1.900</h4>
          <p className="text-gray-400 text-roboto">
            Customized for your best performance, this cutting edge Storm
            Connected Watch pushes the boundaries of technology
          </p>
        </div>
        {/*brand-02*/}
        <div className="flex flex-col w-1/3 text-center">
          <div className=" flex justify-center">
            <BrandImageTwo />
          </div>

          <h4 className="text-2xl">Ocean Band</h4>
          <h4 className="text-2xl font-bold text-lime-400">$1.999</h4>
          <p className="text-gray-400 text-roboto">
            A new dimension in watchmaking. This cutting-edge Storm Connected
            Watch pushes the boundaries of technology.
          </p>
        </div>
        {/*brand-03*/}
        <div className="flex flex-col w-1/3 text-center">
          <div className=" flex justify-center">
            <BrandImageThree />
          </div>

          <h4 className="text-2xl">Trail Loop</h4>
          <h4 className="text-2xl font-bold text-lime-400">$2.075</h4>
          <p className="text-gray-400 text-roboto">
            Opening an exciting new dimension in digital watchmaking. This
            advanced Storm Connected Watch is as luxurious as ever.
          </p>
        </div>
      </div>
    </div>
  );
};

const Order = () => {
  return (
    <div className="bg-black text-white text-roboto">
      <div className="flex flex-row justify-between p-16">
        {/*details */}
        <div className="flex flex-col justify-center w-1/2 space-y-10">
          <h1 className="text-4xl font-medium text-roboto">
            The last delivery you <br /> need to stay home for.
          </h1>
          <div className="flex flex-row">
            {/*small image */}
            <div className="flex justify-center p-3">
              <SmallImage />
            </div>

            {/*it's details */}
            <div className="flex w-2/3 flex-col space-y-2 p-3 justify-center">
              <h2 className=" text-xl font-semibold">
                Storm watch - The first smart watch
              </h2>
              <p className="">Worry free parcel deliveries</p>
            </div>
          </div>

          <ul className="list-none pl-8 space-y-2">
            <li className="relative before:content-['✔️'] before:absolute before:-left-6 before:flex before:items-center before:justify-center before:w-5 before:h-5 before:rounded-full before:bg-yellow-400 before:text-[12px]">
              Starts shipping October - 2022
            </li>
            <li className="relative before:content-['✔️'] before:absolute before:-left-6 before:flex before:items-center before:justify-center before:w-5 before:h-5 before:rounded-full before:bg-yellow-400 before:text-[12px]">
              Pick up your items easily and safely
            </li>
            <li className="relative before:content-['✔️'] before:absolute before:-left-6 before:flex before:items-center before:justify-center before:w-5 before:h-5 before:rounded-full before:bg-yellow-400 before:text-[12px]">
              Get 3% Daily cash back. All up front
            </li>
            <li className="relative before:content-['✔️'] before:absolute before:-left-6 before:flex before:items-center before:justify-center before:w-5 before:h-5 before:rounded-full before:bg-yellow-400 before:text-[12px]">
              Cancel anytime,money back
            </li>
            <li className="relative before:content-['✔️'] before:absolute before:-left-6 before:flex before:items-center before:justify-center before:w-5 before:h-5 before:rounded-full before:bg-yellow-400 before:text-[12px]">
              Be the first with a Storm Watch
            </li>
          </ul>

          <div className="flex rounded bg-lime-400 text-black hover:bg-yellow-400 w-1/2 p-2 h-auto justify-center font-semibold text-lg">
            <button>Pre-order-$1900</button>
          </div>
        </div>
        {/*image */}
        <div className="flex-col justify-center hidden md:block ">
          <SideWatch />
        </div>
      </div>
    </div>
  );
};

const Contact = () => {
  return (
    <div className="bg-black text-white font-roboto">
      {/* Top Banner */}
      <section
        className="relative text-center py-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${backWatch})` }}
      >
        {/* Optional dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">Get your smart watch now</h1>
          <p className="text-gray-300 mb-6 font-semibold">
            Get a 3% cashback, only for Pre-order
          </p>
          <button className="bg-lime-400 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded">
            Pre-Order Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="grid grid-cols-1 md:grid-cols-4 gap-8 px-8 py-12 bg-black">
        {/* Logo & Description */}
        <div className="flex space-y-20 flex-col hover:bg-gradient-to-b from-gray-900 to-black p-[55px]">
          <div>
            <ClockIcon2 className="font-bold text-4xl text-white" />
            <h2 className="text-xl font-bold mb-2">Storm Watch</h2>
          </div>
          <div>
            <p className="text-gray-400 text-sm mt-[70%]">
              Find strength in numbers. Making progress as an athlete
              requires accurate data and insights.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-10 hover:bg-gradient-to-b from-gray-900 to-black p-[85px]">
          <h3 className="text-lime-500 font-semibold mb-4">Storm</h3>

          <ul className="space-y-2">
            <li>Our Company</li>
            <li>Our Story</li>
            <li>Career</li>
            <li>Site Map</li>
          </ul>

          <div><p className=" text-gray-400 mt-[80%]">Documentation</p></div>
        </div>

        {/* Support */}
        <div className="space-y-6 hover:bg-gradient-to-b from-gray-900 to-black p-[85px]">
          <h3 className="text-gray-400 font-semibold mb-4">Support</h3>
          <ul className="space-y-2">
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Customer Care</li>
            <li>Warranty</li>
            <li>Shipping</li>
            <li>Track Order</li>
          </ul>
          <div><p className=" text-gray-400 mt-[55%]">privacy policy</p></div>
        </div>

        {/* Social Media */}
        <div className="space-y-6 hover:bg-gradient-to-b from-gray-900 to-black p-[85px]">
          <h3 className="text-gray-400 font-semibold mb-4">Social Media</h3>
          <ul className="space-y-2 mt-4">
            <li>Instagram</li>
            <li>Facebook</li>
            <li>LinkedIn</li>
            <li>Twitter</li>
          </ul>
          <div><p className="text-gray-400 mt-[89%]">Terms and condition</p></div>
        </div>
      </footer>
    </div>
  );
};

export { Navbar, Header, About, Features, Performance, Order, Contact };
