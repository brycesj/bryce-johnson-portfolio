import type { Project } from "./projects";

const asset = "/projects/autonomous-vehicle";

export const autonomousVehicle: Project = {
  slug: "autonomous-vehicle",
  title: "Autonomous Vehicle",
  subtitle: "GPS route following and obstacle detection on a small-scale Robocar",
  description:
    "For our UC San Diego ECE/MAE 148 final project, my team built a small autonomous car that follows a recorded GPS route and uses LiDAR to slow down or stop when something is in the way.",
  coverImage: `${asset}/bryce-and-waymo.webp`,
  coverAlt: "Bryce holding the Team 10 Robocar in front of a Waymo",
  coverPosition: "50% 56%",
  tags: ["Raspberry Pi 5", "ROS 2", "RTK GPS", "LiDAR", "OAK-D Lite", "DonkeyCar"],
  accent: "from-cyan-600 to-blue-700",
  link: "https://github.com/UCSD-Silberman-Classes-and-Projects/UCSD-ECEMAE148-FALL_26-Final_Project_Team_10",
  linkLabel: "View Team 10 on GitHub",
  highlights: [
    "Recorded an L-shaped GPS route with 131 waypoints over about 56 meters",
    "Used LiDAR to limit throttle without losing the car’s place on the route",
    "Used stereo depth and camera tracking to estimate how obstacles were moving"
  ],
  sections: [
    {
      eyebrow: "Navigation",
      title: "Turning a Recorded Route Into a Repeatable Run",
      body:
        "I worked on connecting GPS route following to our obstacle response. On the Raspberry Pi 5, DonkeyCar used the car’s RTK GPS position to estimate how far it was from the recorded path and adjust its steering. I added one-way playback so the car could stop at the end of the route, a check that the starting point had been set, and steering limits before commands reached the motor controller.",
      layout: "media-left",
      media: [{
        type: "image",
        src: `${asset}/full-robocar.webp`,
        alt: "The assembled Robocar shown from the side, including its sensor tower, case, and drivetrain",
        caption: "The assembled Robocar before an outdoor run",
        aspect: "standard"
      }]
    },
    {
      eyebrow: "Perception",
      title: "How the Car Slowed or Stopped",
      body:
        "The LiDAR sent scans into ROS 2. We checked for obstacles in the strip of space the car was about to drive through. When an object was close, that check could reduce throttle or hold the car stopped without resetting its route progress. We also used an OAK-D Lite stereo camera to estimate distance and track motion across frames. LiDAR controlled the throttle in our usual GPS demo; the camera let us see how obstacles were moving. Driving around an obstacle and returning to the route was still future work.",
      layout: "single",
      media: [{
        type: "image",
        src: `${asset}/software-architecture.svg`,
        alt: "System diagram connecting GPS navigation, LiDAR and camera perception, and the motor controller",
        caption: "Team 10 software architecture",
        fit: "contain",
        aspect: "wide"
      }]
    },
    {
      eyebrow: "Hardware",
      title: "What Was Inside the Robocar",
      body:
        "A Raspberry Pi 5 ran DonkeyCar and ROS 2. A Point One Navigation RTK GPS receiver and external antenna gave us the position for route following. The LD06 scanning LiDAR sent range data through a USB serial adapter, and the Luxonis OAK-D Lite provided stereo depth for tracking people. A USB hub connected the sensors and the Logitech F710 receiver for manual driving. The Wi-Fi adapter and HDMI plug helped with setup and debugging.\n\nOn the power side, a battery fed an anti-spark switch and XT60 and XT30 splitters. The VESC Mini 6.7 drove the traction motor, a servo power distribution board fed the steering servo, and a DC-to-DC converter supplied the Pi over USB-C. A voltage tester let us check the battery separately.",
      media: [{
        type: "image",
        src: `${asset}/hardware-wiring.webp`,
        alt: "Robocar wiring diagram showing sensors, Raspberry Pi, controller, motor, servo, and battery power distribution",
        caption: "Robocar wiring and power diagram",
        href: `${asset}/hardware-wiring.webp`,
        aspect: "landscape"
      }]
    },
    {
      eyebrow: "Motion tracking",
      title: "Estimating Walking Speed",
      body:
        "We wanted to know not just where a person was, but how fast they were moving. The OAK-D Lite gave us depth for a person tracked across frames. By comparing their position at different times, we estimated their walking speed and projected where they might move next. The LiDAR gave us a separate range measurement in front of the car. In the GPS run it handled slowing and stopping; the speed demo was a separate test of the perception system. At 0:48, the overlay estimates 1.02 m/s as someone crosses to the left, while the LiDAR display shows the obstacle stop.",
      layout: "video-first",
      media: [{
        type: "video",
        src: `${asset}/human-speed-demo.mp4`,
        poster: `${asset}/human-speed-demo-poster.webp`,
        caption: "Human speed demo: estimated speed and direction beside the live LiDAR scan",
        aspect: "wide"
      }]
    },
    {
      eyebrow: "Demo",
      title: "Obstacle Response Demonstration",
      body: "This team demo shows how the car responds to an obstacle in its path.",
      media: [{
        type: "video",
        src: "https://drive.google.com/file/d/1wVz_pjtIl3sp4jyisY9Xi0W0ptB2YNU1/view",
        caption: "Team 10 obstacle response demo",
        aspect: "wide"
      }]
    },
    {
      title: "CAD and Physical Designs",
      body:
        "We designed a casing to keep the electronics and wiring tidy and give the car a cleaner profile. We also made a raised holder for the LiDAR to give it a clearer view in front of the car, away from the body and wiring. The CAD models show how both parts fit into the build.",
      layout: "paired",
      media: [
        {
          type: "image",
          src: `${asset}/chassis-assembly.png`,
          alt: "Team 10 CAD assembly showing the electronics casing",
          caption: "Electronics casing and chassis assembly",
          fit: "contain",
          aspect: "poster"
        },
        {
          type: "image",
          src: `${asset}/raised-mounting-plate.png`,
          alt: "Team 10 CAD model of the raised LiDAR mount",
          caption: "Raised mount for a clearer forward LiDAR scan",
          fit: "contain",
          aspect: "poster"
        }
      ]
    },
    {
      title: "Comparison!",
      body:
        "We took our mini Waymo on a little joyride in its full size counterpart. To celebrate finishing the project, we ordered a Waymo and rode it to class, where we presented our final findings on dynamic obstacle avoidance. Here’s our Robocar next to the real thing.",
      media: [{
        type: "image",
        src: `${asset}/robocar-and-waymo.webp`,
        alt: "The Team 10 Robocar on the sidewalk next to a full size Waymo",
        caption: "Our Robocar next to a Waymo",
        aspect: "poster"
      }]
    }
  ]
};
