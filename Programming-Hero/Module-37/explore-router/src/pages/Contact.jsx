import React from "react";

const Contact = () => {
  return (
    <section class="bg-base-200 text-base-content py-16 px-4">
      <div class="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div class="space-y-4">
          <span class="badge badge-primary badge-soft">Contact</span>
          <h2 class="text-3xl font-bold">Get in touch</h2>
          <p class="text-base-content/75">
            Have a project in mind or a quick question? Send a note and we will
            get back to you.
          </p>
          <div class="space-y-2 pt-2 text-sm">
            <p>
              <span class="font-semibold">Email:</span> hello@example.com
            </p>
            <p>
              <span class="font-semibold">Hours:</span> Mon–Fri, 9:00 AM – 6:00
              PM
            </p>
          </div>
        </div>

        <div class="card bg-base-100 shadow-sm border border-base-300">
          <form class="card-body space-y-4">
            <fieldset class="fieldset">
              <legend class="fieldset-legend">Name</legend>
              <input
                type="text"
                placeholder="Your name"
                class="input input-bordered w-full"
                required
              />
            </fieldset>

            <fieldset class="fieldset">
              <legend class="fieldset-legend">Email</legend>
              <input
                type="email"
                placeholder="you@example.com"
                class="input input-bordered w-full"
                required
              />
            </fieldset>

            <fieldset class="fieldset">
              <legend class="fieldset-legend">Message</legend>
              <textarea
                rows="4"
                placeholder="Tell us what you need..."
                class="textarea textarea-bordered w-full"
                required
              ></textarea>
            </fieldset>

            <button type="submit" class="btn btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
