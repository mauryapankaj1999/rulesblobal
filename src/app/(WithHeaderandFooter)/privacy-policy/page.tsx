"use client";
import { PageBanner2 } from "@/components/PageBanner";
import Link from "next/link";
import React from "react";

function Page() {
  return (
    <main>
      <PageBanner2 title="Privacy Policy" className="!mb-5" />
      <section className=" pb-28 before:bg-[url('/designs/bg_1.png')] bg before:!bg-left before:!opacity-10">
        <div className="container mx-auto">
          <div className="privacy-policy">
            <p>
              Rules Sport Tech Private Limited (here in after &#39;Rules&#39;)
              recognises and understands the importance of ensuring the privacy
              and security of its users and the information they provide to us.
              We acknowledge our responsibility to ensure that we maintain the
              confidentiality of the information we collect as responsible data
              controllers and data processors.
            </p>
            <p>
              This Privacy Policy is designed to inform our users on how
              personal data is collected from our website and how it is stored
              and or used.
            </p>

            <h2 className="font-semibold">What data do we collect?</h2>
            <p>Our company collects the following information:</p>
            <ul className="list-disc list-inside">
              <li>Name</li>
              <li>Email ID</li>
              <li>Phone Number</li>
            </ul>

            <h2 className="font-semibold">How do we collect your data?</h2>
            <p>
              Any personal data retained or collected by us is directly provided
              by you in the following ways:
            </p>
            <ul className="list-disc list-inside">
              <li>When forms are submitted by the user</li>
            </ul>

            <h2 className="font-semibold">How will we use your data?</h2>
            <p>The data collected is done so that:</p>
            <ul className="list-disc list-inside">
              <li>We can address your queries and respond to messages.</li>
            </ul>

            <h2 className="font-semibold">How do we store your data?</h2>
            <p>
              When you share your data with us, it is securely stored in a
              MongoDB database. We implement industry-standard encryption
              techniques, including MD5, BASE64, SHA-1, SHA-256, and SHA-512, to
              safeguard your information and maintain its confidentiality and
              integrity.
            </p>
            <p>
              All collected data is securely managed within our MongoDB
              infrastructure. We retain the data you provide for an indefinite
              period, unless otherwise requested or required by applicable laws.
            </p>

            <h2 className="font-semibold">Marketing</h2>
            <p>
              Rules does not send marketing/promotional emails and your data
              will be used for the sole purpose of addressing queries.
            </p>

            <h2 className="font-semibold">
              What is your data protection rights?
            </h2>
            <p>
              Our company would like for you to be aware of your rights under
              the law. As a user, you are entitled to the following rights:
            </p>
            <ul className="list-disc space-y-1">
              <li>
                <span className="font-medium">The right to access:</span> As a
                user, you are entitled to request Rules for copies of the
                personal data collected.
              </li>
              <li>
                <span className="font-medium">The right to rectification:</span>{" "}
                As a user, you have the right to request Rules to correct any
                information so collected that you believe to be inaccurate. As a
                user, you also have a right to request Rules to complete
                information that you believe to be incomplete.
              </li>
              <li>
                <span className="font-medium">The right to erasure:</span> As a
                user, you have the right to request Rules to erase your personal
                data, under certain conditions.
              </li>
              <li>
                <span className="font-medium">
                  The right to restrict processing:
                </span>{" "}
                As a user, you have the right to request Rules to restrict the
                processing of your personal data, under certain conditions.
              </li>
              <li>
                <span className="font-medium">
                  The right to object processing:
                </span>{" "}
                As a user, you have the right to request Rules to object to the
                processing of your personal data, under certain conditions.
              </li>
              <li>
                <span className="font-medium">
                  The right to data portability:
                </span>{" "}
                As a user, you have the right to request that Rules transfer the
                data collected by us to you or to a third-party organization,
                under certain conditions.
              </li>
            </ul>
            <p>
              If a request is duly made by a user, Rules will respond to such
              requests within one month (30 calendar days). If you would like
              the opportunity to exercise one of your Data Protection Rights,
              please contact us at:
            </p>
            <p>
              Email us at –{" "}
              <Link
                href="mailto:contact@rulesglobal.com"
                className="hover:text-yellow underline font-medium"
              >
                contact@rulesglobal.com
              </Link>
            </p>

            <h2 className="font-semibold">What are cookies?</h2>
            <p>
              Cookies are messages that web servers pass to your web browser
              when you visit Internet sites. Your browser stores each message in
              a small file, called cookie.txt. When you request another page
              from the server, your browser sends the cookie back to the server.
              For more information on cookies, visit{" "}
              <Link
                href="https://www.allaboutcookies.org/cookies/"
                target="_blank"
                className="hover:text-yellow underline font-medium"
              >
                https://www.allaboutcookies.org/cookies/
              </Link>
            </p>

            <h2 className="font-semibold">What types of cookies do we use?</h2>
            <ul className="list-disc list-inside">
              <li>Google Analytics (_ga) & (_gid)</li>
              <li>_gat</li>
            </ul>

            <h2 className="font-semibold">Why do we use cookies?</h2>
            <ul className="list-disc list-inside">
              <li>
                To keep records of the data submitted and for data analysis
                purposes.
              </li>
            </ul>

            <h2 className="font-semibold"> How to manage your cookies?</h2>
            <p>
              You may change the settings on your browser to not accept cookies
              and for instructions on how to change your settings, please visit
              the above-mentioned website. Please note that by disabling this
              function, some features of our website may not work as intended.
            </p>

            <h2 className="font-semibold">
              Privacy Policies of Other Websites
            </h2>
            <p>
              This website may contain links to other websites. It must be noted
              that this Privacy Policy applies only to our website. If you clink
              on a link that redirects you to another website, their Privacy
              Policy may differ and you should read the same.
            </p>

            <h2 className="font-semibold"> Changes to our Privacy Policy</h2>
            <p>
              In light of legal and technical requirements, our Privacy Policy
              may be the subject of review or undergo periodic changes. This
              Privacy Policy was last updated on 21st April 2025.
            </p>

            <h2 className="font-semibold"> How to Contact Us</h2>
            <p>
              If you have any questions about Rules Company Privacy Policy, the
              Data we collect and store, or would like the opportunity to
              exercise one of your Data Protection Rights, please contact us at:
            </p>
            <p>
              Email us at:{" "}
              <Link
                href="mailto:contact@rulesglobal.com"
                className="hover:text-yellow underline font-medium"
              >
                contact@rulesglobal.com
              </Link>
            </p>
          </div>
        </div>
      </section>{" "}
    </main>
  );
}

export default Page;
