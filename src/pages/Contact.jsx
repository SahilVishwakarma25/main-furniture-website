import React from "react";
import "../index.css";
import "../App.css";
function Contact() {
  return (
    <div className="contact_us">
      <div className="responsive-container-block container">
        <form className="form-box">
          <p className="text-blk contact-head" >
            Have Any Qureries?
            <div style={{display:"flex"}}>
               <a href=""><img src="/instagram-2016-logo-svgrepo-com.svg" className="contact-image" alt="" /></a>
            <a href="https://wa.me/qr/UCAD4YCGJ4TED1">  
            <img src="/whatsapp-icon-logo-svgrepo-com.svg" className="contact-image" alt="" /></a>
            <a href=""><img src="/facebook-svgrepo-com.svg" className="contact-image" alt="" /></a>
            </div>
          </p>
          <p className="text-blk contact-subhead">Contact Us Now!!</p>
          <div className="container-block form-wrapper">
            <div className="responsive-container-block">
              <div
                className="responsive-cell-block wk-ipadp-6 wk-tab-12 wk-mobile-12 wk-desk-6"
                id="i10mt-4"
              >
                <p className="text-blk input-title">First Name</p>
                <input className="input" id="ijowk-4" name="FirstName" />
              </div>
              <div className="responsive-cell-block wk-desk-6 wk-ipadp-6 wk-tab-12 wk-mobile-12">
                <p className="text-blk input-title">Last Name</p>
                <input className="input" id="indfi-3" name="Last Name" />
              </div>
              <div className="responsive-cell-block wk-desk-6 wk-ipadp-6 wk-tab-12 wk-mobile-12">
                <p className="text-blk input-title">Email</p>
                <input className="input" id="ipmgh-4" name="Email" />
              </div>
              <div className="responsive-cell-block wk-desk-6 wk-ipadp-6 wk-tab-12 wk-mobile-12">
                <p className="text-blk input-title">Phone No.</p>
                <input className="input" id="imgis-4" name="PhoneNumber" />
              </div>
              <div
                className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-12 wk-ipadp-12"
                id="i634i-4"
              >
                <p className="text-blk input-title">Message</p>
                <textarea
                  className="textinput"
                  id="i5vyy-4"
                  placeholder="Write your message..."
                  defaultValue={""}
                />
              </div>
            </div>
            <button className="submit-btn">Send Message</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Contact;
