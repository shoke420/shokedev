
/* ========================================
   SHOKE DEV — WEBSITE CONTENT & FUNCTIONALITY
======================================== */


/* 1. WEBSITE CONTENT */

const site = {

  // Identity
  brandName: "Shoke Dev",
  displayName: "Caleb Shoke",
  fullName: "Oshioke Caleb Ikekhai",
  title: "Web Developer",

  headline: "I build websites and systems you can manage yourself.",
  availability: "Open for new projects",

  // Personal details
  photo: "images/me.jpg",
  cv: "",

  // Skills
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "GitHub",
    "Supabase"
  ],

  // Services
  services: [
    [
      "Landing Pages",
      "Focused pages for products, services, campaigns and events that help turn visitors into enquiries and customers."
    ],
    [
      "Website Development",
      "Professional websites for individuals, businesses and organisations to establish their online presence and showcase what they do."
    ],
    [
      "E-commerce & Online Stores",
      "Online stores that let customers explore products and place orders, while giving you tools to manage your store."
    ],
    [
      "Custom Systems & Web Applications",
      "Practical digital tools, dashboards and systems designed to simplify work and help you manage everyday operations."
    ],
    [
      "Website Maintenance & Support",
      "Ongoing updates, improvements, troubleshooting and technical support to keep your website working smoothly as your needs change."
    ]
  ],

  // What clients can expect
  promises: [
    "Clear communication throughout the development process.",
    "Solutions built around your requirements and how you work.",
    "Guidance on managing your website or system where applicable."
  ],

  // Development process
  steps: [
    "Let's Talk — I'll listen to your ideas, understand what you need and what you want to achieve. You don't need technical knowledge to get started.",
    "Plan & Understand — We'll discuss the features, requirements and expected behaviour, then agree on a practical direction.",
    "Design & Build — I'll build around your needs and keep you involved with progress updates along the way.",
    "Test & Refine — We'll test the work, review your feedback and make reasonable adjustments. Significant changes to the agreed scope will be discussed separately.",
    "Launch & Take Control — Once everything is ready, we'll launch your project and I'll guide you through the management features."
  ],

  // Frequently asked questions
  questions: [
    [
      "How much do you charge for a website or system?",
      "The cost depends on what you need, the features involved and the complexity of the project. We'll discuss your requirements first, then I'll provide a quotation. I don't use a fixed price for every project."
    ],
    [
      "How long will my project take?",
      "It depends on the size and complexity of the project. Once I understand what you need, we can agree on a realistic timeline."
    ],
    [
      "Will I be able to manage my website myself?",
      "Where applicable, I'll build management features that allow you to update content, products, prices, photos, orders and other parts of your website without needing a developer for every small change."
    ],
    [
      "Can I request changes during development?",
      "Absolutely. I want you involved throughout the process. Reasonable adjustments are welcome. If a request significantly changes the agreed scope, we'll discuss it and agree on the next steps first."
    ],
    [
      "Will you teach me how to use my website or system?",
      "Yes. I'll guide you through the management features so you understand how to use the website or system and handle the tasks it was built for."
    ],
    [
      "Do you provide maintenance and support after launch?",
      "Yes. I can help with updates, improvements, troubleshooting and technical support after launch. The type and cost of ongoing support will depend on what you need."
    ],
    [
      "Do I need technical knowledge to work with you?",
      "No. You only need to explain what you're trying to achieve. I'll handle the technical side and explain things in simple language."
    ],
    [
      "Can you build something specifically for my business or idea?",
      "Yes. I want to understand how your business works and what you need before deciding how to build the solution. The goal is to create something that fits your actual needs."
    ],
    [
      "Do you work with international clients?",
      "Yes. I work with clients locally and internationally. Distance isn't a barrier to discussing, planning and working on a project."
    ],
    [
      "How do we communicate if we're in different countries?",
      "We can communicate through email, WhatsApp or online meetings. I'll keep you updated throughout the development process."
    ]
  ],

  // Portfolio projects
  projects: [

    {
      title: "Dooba Tasty Blends",

      summary:
        "A food business website designed to simplify online ordering and give the business owners control over their products, menu and daily operations.",

      story:
        "I built a food business website with customer ordering and a management area for the business. The owner can manage products and categories, upload product images, update weekly specials, manage orders and control whether the shop is open or closed. Customers can place orders through WhatsApp, with order records also saved in the system.",

      tools: "HTML, CSS, JavaScript, Supabase",

      link: "https://shoke420.github.io/Dooba-Tasty-Blends/",

      // Add real screenshots here later.
      // Example: ["images/dooba-1.png", "Customer menu"]

      shots: []
    },

    {
      title: "Personal Expense Tracker",

      summary:
        "A personal finance tool built to help users record transactions and keep track of their spending.",

      story:
        "I built a browser-based expense tracker that allows users to record their financial transactions and keep track of their spending. It uses browser storage to retain saved transactions.",

      tools: "HTML, CSS, JavaScript, Local Storage",

      link:
        "https://shoke420.github.io/Personal-Expense-Tracker/",

      // Add real screenshots here later.

      shots: []
    }

  ],

  // Only genuine testimonials should be added here.
  reviews: [],

  // Contact form options
  durations: [
    "As soon as possible",
    "1 to 2 weeks",
    "3 to 4 weeks",
    "1 to 3 months",
    "I'm not sure yet"
  ],

  // Contact details
  email: "calebshoke11@gmail.com",

  // International format, without + or spaces.
  whatsapp: "2348066395242",

  socials: [
    ["GitHub", "https://github.com/shoke420"],
    ["LinkedIn", "https://www.linkedin.com/in/caleb-ikekhai-350351441/"],
    ["WhatsApp", "https://wa.me/2348066395242"],
    ["Email", "mailto:calebshoke11@gmail.com"]
  ],

  // Add your Web3Forms access key here when ready.
  formKey: ""

};


/* 2. HELPER FUNCTIONS */

const $ = (id) => document.getElementById(id);


function add(parent, tag, text = "") {

  const element = document.createElement(tag);

  element.textContent = text;

  parent.append(element);

  return element;

}


function card(parent, title, text) {

  const box = add(parent, "article");

  box.className = "card";

  add(box, "h3", title);

  add(box, "p", text);

  return box;

}


/* 3. PAGE TITLE AND BASIC DETAILS */

document.title =
  site.brandName + " | " + site.title;


// Update the availability badge.
const availabilityBadge =
  document.querySelector('[data-text="availability"]');

if (availabilityBadge) {
  availabilityBadge.textContent = site.availability;
}


// Update the footer year.
if ($("year")) {
  $("year").textContent = new Date().getFullYear();
}


// Set the photograph.
const photo = $("photo");

if (photo) {

  photo.onload = () => {
    $("photoHint").hidden = true;
  };

  photo.onerror = () => {
    photo.hidden = true;
    $("photoHint").hidden = false;
  };

  photo.src = site.photo;

}


// Display CV link only when a CV is provided.
if (site.cv && $("cv")) {

  $("cv").href = site.cv;

  $("cv").hidden = false;

}


/* 4. SKILLS */

site.skills.forEach((skill) => {

  add($("skills"), "li", skill);

});


/* 5. WHAT CLIENTS CAN EXPECT */

site.promises.forEach((promise) => {

  add($("promises"), "li", promise);

});


/* 6. DEVELOPMENT PROCESS */

site.steps.forEach((step) => {

  add($("steps"), "li", step);

});


/* 7. SERVICES */

site.services.forEach(([title, description]) => {

  card(
    $("serviceList"),
    title,
    description
  );

});


/* 8. TESTIMONIALS */

site.reviews.forEach(([name, comment]) => {

  card(
    $("reviewList"),
    name,
    comment
  );

});


// Keep testimonials hidden until real reviews exist.
$("reviews").hidden = site.reviews.length === 0;


/* 9. FREQUENTLY ASKED QUESTIONS */

site.questions.forEach(([question, answer]) => {

  const item = add($("questions"), "details");

  add(item, "summary", question);

  add(item, "p", answer);

});


/* 10. CONTACT FORM OPTIONS */

site.durations.forEach((duration) => {

  const option = add(
    $("duration"),
    "option",
    duration
  );

  option.value = duration;

});


/* 11. SOCIAL AND CONTACT LINKS */

site.socials.forEach(([label, url]) => {

  const link = add($("socials"), "a", label);

  link.href = url;

  // Open external websites in a new tab.
  if (url.startsWith("http")) {

    link.target = "_blank";

    link.rel = "noopener noreferrer";

  }

});


/* 12. PROJECT GALLERY */

function showShot([src, description]) {

  $("big").src = src;

  $("big").alt = description;

  $("caption").textContent = description;

  // Small transition when changing screenshots.
  if ($("big").animate) {

    $("big").animate(
      [
        {
          opacity: 0,
          transform: "translateX(20px)"
        },
        {
          opacity: 1,
          transform: "translateX(0)"
        }
      ],
      350
    );

  }

}


function openProject(project) {

  $("gTitle").textContent = project.title;

  $("story").textContent = project.story;

  $("tools").textContent =
    "Built with: " + project.tools;

  $("visit").href = project.link;

  // Show screenshot area only when screenshots exist.
  $("figure").hidden = project.shots.length === 0;

  $("thumbs").textContent = "";

  project.shots.forEach((shot) => {

    const button = add(
      $("thumbs"),
      "button"
    );

    button.type = "button";

    button.setAttribute(
      "aria-label",
      "View " + shot[1]
    );

    const image = add(button, "img");

    image.src = shot[0];

    image.alt = shot[1];

    button.onclick = () => showShot(shot);

  });


  if (project.shots.length > 0) {

    showShot(project.shots[0]);

  }


  $("gallery").showModal();

}


// Create project cards.
site.projects.forEach((project) => {

  const box = card(
    $("projects"),
    project.title,
    project.summary
  );

  // Add a screenshot preview when available.
  if (project.shots.length > 0) {

    const image = document.createElement("img");

    image.src = project.shots[0][0];

    image.alt = project.title;

    box.prepend(image);

  }


  // Project gallery button.
  const button = add(
    box,
    "button",
    "View project"
  );

  button.type = "button";

  button.className = "button";

  button.onclick = () => openProject(project);

});


// Close gallery.
$("close").onclick = () => {

  $("gallery").close();

};


// Close gallery when clicking outside its content.
$("gallery").addEventListener("click", (event) => {

  if (event.target === $("gallery")) {

    $("gallery").close();

  }

});


/* 13. CONTACT FORM */

function prepareWhatsAppMessage(formData) {

  return [
    "Hello, I'm " + formData.name + ".",
    "",
    "Email: " + formData.email,
    "Country: " + formData.country,
    "WhatsApp: " + (formData.phone || "Not provided"),
    "",
    "Project type: " + formData.projectType,
    "Expected timeline: " + formData.duration,
    "",
    "Project details:",
    formData.message
  ].join("\n");

}


function showWhatsAppOption(message) {

  const whatsappLink =
    "https://wa.me/" +
    site.whatsapp +
    "?text=" +
    encodeURIComponent(message);

  $("whatsapp").href = whatsappLink;

  $("whatsapp").hidden = false;

}


// Handle form submission.
$("form").onsubmit = async (event) => {

  event.preventDefault();

  const form = event.target;

  const formData = Object.fromEntries(
    new FormData(form)
  );

  const whatsappMessage =
    prepareWhatsAppMessage(formData);


  // If email sending is not configured yet,
  // offer WhatsApp as an alternative.
  if (!site.formKey) {

    $("status").textContent =
      "Email submission is not configured yet. You can send your enquiry directly through WhatsApp.";

    showWhatsAppOption(whatsappMessage);

    return;

  }


  $("status").textContent = "Sending your enquiry...";

  $("whatsapp").hidden = true;


  try {

    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },

        body: JSON.stringify({

          access_key: site.formKey,

          subject: "New project enquiry — Shoke Dev",

          from_name: formData.name,

          email: formData.email,

          country: formData.country,

          phone: formData.phone,

          project_type: formData.projectType,

          duration: formData.duration,

          message: formData.message

        })

      }
    );


    const result = await response.json();


    if (!response.ok || !result.success) {

      throw new Error(
        result.message || "Unable to send enquiry."
      );

    }


    $("status").textContent =
      "Thank you for your enquiry. Your message has been received successfully. I'll get back to you as soon as possible.";

    // Offer WhatsApp as an optional follow-up.
    showWhatsAppOption(whatsappMessage);

    form.reset();


  } catch (error) {

    $("status").textContent =
      "Unable to submit your enquiry. Something went wrong while sending your message. Please try again shortly, or contact me directly through WhatsApp.";

    showWhatsAppOption(whatsappMessage);

  }

};


/* 14. SCROLL REVEAL ANIMATIONS */

if ("IntersectionObserver" in window) {

  const appear = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("seen");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.08
    }
  );


  document
    .querySelectorAll("section:not(#home)")
    .forEach((section) => {

      section.classList.add("reveal");

      appear.observe(section);

    });

}


/* 15. SKILL ANIMATIONS */

document
  .querySelectorAll("#skills li")
  .forEach((item, index) => {

    item.style.animationDelay =
      index * 0.12 + "s";

  });


/* 16. ACTIVE NAVIGATION */

if ("IntersectionObserver" in window) {

  const spy = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) return;

        document.querySelectorAll(".nav-links a")
          .forEach((link) => {

            link.classList.toggle(
              "active",
              link.hash === "#" + entry.target.id
            );

          });

      });

    },
    {
      rootMargin: "-40% 0px -55% 0px"
    }
  );


  document
    .querySelectorAll("main section")
    .forEach((section) => {

      spy.observe(section);

    });

}

