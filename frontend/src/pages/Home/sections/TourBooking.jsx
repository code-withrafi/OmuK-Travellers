import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import SectionTitle from "../../../components/ui/SectionTitle";
import bookingDestinations from "../../../data/booking";


function TourBooking() {

  const { t } = useTranslation();

  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");
  const [persons, setPersons] = useState(1);

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);


  const getToday = () => {

    const today = new Date();

    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  };


  const validateForm = () => {

    const newErrors = {};

    if (!name.trim())
      newErrors.name = t("booking.validation.name");

    if (!destination)
      newErrors.destination = t("booking.validation.destination");

    if (!date)
      newErrors.date = t("booking.validation.date");
    else if (date < getToday())
      newErrors.date = t("booking.validation.pastDate");

    if (!phone.trim())
      newErrors.phone = t("booking.validation.phone");
    else if (!/^[+]?[\d\s()-]{7,20}$/.test(phone.trim()))
      newErrors.phone = t("booking.validation.invalidPhone");

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };


  const handleSubmit = async (e) => {

    e.preventDefault();
    setStatus("");

    if (!validateForm()) return;

    setLoading(true);

    try {

      const selectedDestination = bookingDestinations.find(
        (item) => item.key === destination
      );

      const formData = new FormData();

      formData.append("name", name);
      formData.append(
        "destination",
        selectedDestination
          ? t(`booking.packages.${selectedDestination.key}`)
          : destination
      );
      formData.append("date", date);
      formData.append("phone", phone);
      formData.append("persons", persons);

      const response = await fetch(
        "https://formspree.io/f/xqpkqlde",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (response.ok) {

        setStatus(t("booking.success"));
        setName("");
        setDestination("");
        setDate("");
        setPhone("");
        setPersons(1);
        setErrors({});

      } else {

        setStatus(t("booking.error"));

      }

    } catch (error) {

      console.error("Formspree submission error:", error);
      setStatus(t("booking.error"));

    } finally {

      setLoading(false);

    }

  };


  const clearError = (field) => {

    setErrors((prev) => ({
      ...prev,
      [field]: ""
    }));

  };


  const fieldClass = `
    font-body
    w-full
    bg-transparent
    border-0
    border-b
    border-white/15
    text-[#F5F5F5]
    text-sm
    py-2
    outline-none
    focus:border-[#9CB080]
    transition-colors
    cursor-pointer
  `;

  const labelClass =
    "font-body block mb-1.5 text-[#FFFAF3]/70 text-xs font-semibold tracking-wide";

  const errorClass =
    "font-body mt-1.5 text-red-300 text-[11px]";


  return (

    <section
      id="booking"
      className="
        py-20
        sm:py-24
        bg-[#2B5748]
        overflow-hidden
      "
    >

      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          title={t("booking.title")}
          subtitle={t("booking.subtitle")}
        />


        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="
            relative
            mt-10
            max-w-md
            mx-auto
            bg-[#273338]/70
            backdrop-blur-xl
            rounded-2xl
            border
            border-white/10
            shadow-xl
          "
        >

          {/* Ticket Notches */}

          <div
            className="
              absolute
              left-0
              top-[172px]
              -translate-x-1/2
              w-6
              h-6
              rounded-full
              bg-[#2B5748]
            "
          />

          <div
            className="
              absolute
              right-0
              top-[172px]
              translate-x-1/2
              w-6
              h-6
              rounded-full
              bg-[#2B5748]
            "
          />


          <div className="p-5 pb-4">

            {/* Description */}

            <p
              className="
                font-body
                text-center
                text-[#F5F5F5]/70
                text-xs
                leading-relaxed
                max-w-xs
                mx-auto
              "
            >
              {t("booking.description")}
            </p>


            <form id="tour-booking-form" onSubmit={handleSubmit}>

              <div className="mt-5 space-y-4">

                {/* Name */}

                <div>

                  <label className={labelClass}>
                    {t("booking.name.label")}
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError("name");
                    }}
                    placeholder={t("booking.name.placeholder")}
                    className={`
                      ${fieldClass}
                      cursor-text
                      placeholder:text-[#F5F5F5]/30
                    `}
                  />

                  {errors.name && (
                    <p className={errorClass}>{errors.name}</p>
                  )}

                </div>


                {/* Destination */}

                <div>

                  <label className={labelClass}>
                    {t("booking.destination.label")}
                  </label>

                  <select
                    value={destination}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      clearError("destination");
                    }}
                    className={fieldClass}
                  >

                    <option value="" disabled>
                      {t("booking.destination.placeholder")}
                    </option>

                    {bookingDestinations.map((item) => (
                      <option key={item.id} value={item.key}>
                        {t(`booking.packages.${item.key}`)}
                      </option>
                    ))}

                  </select>

                  {errors.destination && (
                    <p className={errorClass}>
                      {errors.destination}
                    </p>
                  )}

                </div>


                {/* Date + Phone */}

                <div className="grid grid-cols-2 gap-4">

                  {/* Date */}

                  <div>

                    <label className={labelClass}>
                      {t("booking.date.label")}
                    </label>

                    <input
                      type="date"
                      value={date}
                      min={getToday()}
                      onChange={(e) => {
                        setDate(e.target.value);
                        clearError("date");
                      }}
                      className={fieldClass}
                    />

                    {errors.date && (
                      <p className={errorClass}>{errors.date}</p>
                    )}

                  </div>


                  {/* Phone */}

                  <div>

                    <label className={labelClass}>
                      {t("booking.phone.label")}
                    </label>

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearError("phone");
                      }}
                      placeholder={t("booking.phone.placeholder")}
                      className={`
                        ${fieldClass}
                        cursor-text
                        placeholder:text-[#F5F5F5]/30
                      `}
                    />

                    {errors.phone && (
                      <p className={errorClass}>{errors.phone}</p>
                    )}

                  </div>

                </div>

              </div>

            </form>

          </div>


          {/* Divider */}

          <div className="relative px-5">
            <div className="border-t border-dashed border-white/20" />
          </div>


          <div className="p-5 pt-4">

            {/* Number of Persons */}

            <div className="flex items-center justify-between">

              <span className={labelClass}>
                {t("booking.persons.label")}
              </span>

              <div className="flex items-center gap-4">

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() =>
                    setPersons((prev) => Math.max(1, prev - 1))
                  }
                  className="
                    font-body
                    w-8
                    h-8
                    rounded-full
                    bg-[#618764]
                    text-[#FFFAF3]
                    text-lg
                    font-semibold
                    hover:bg-[#9CB080]
                    hover:text-[#273338]
                    transition
                    cursor-pointer
                  "
                >
                  −
                </motion.button>


                <span
                  className="
                    font-heading
                    min-w-[24px]
                    text-center
                    text-lg
                    font-bold
                    text-[#FFFAF3]
                  "
                >
                  {persons}
                </span>


                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setPersons((prev) => prev + 1)}
                  className="
                    font-body
                    w-8
                    h-8
                    rounded-full
                    bg-[#618764]
                    text-[#FFFAF3]
                    text-lg
                    font-semibold
                    hover:bg-[#9CB080]
                    hover:text-[#273338]
                    transition
                    cursor-pointer
                  "
                >
                  +
                </motion.button>

              </div>

            </div>


            {/* Status */}

            {status && (

              <p
                className={`
                  font-body
                  mt-4
                  text-center
                  text-xs
                  leading-relaxed
                  ${
                    status === t("booking.success")
                      ? "text-[#9CB080]"
                      : "text-red-300"
                  }
                `}
              >
                {status}
              </p>

            )}


            {/* Submit */}

            <motion.button
              type="submit"
              form="tour-booking-form"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.97 }}
              className="
                font-body
                w-full
                mt-5
                px-6
                py-3
                rounded-full
                bg-[#618764]
                text-[#FFFAF3]
                hover:bg-[#9CB080]
                hover:text-[#273338]
                transition
                duration-300
                font-semibold
                text-sm
                cursor-pointer
                disabled:opacity-50
                disabled:cursor-not-allowed
              "
            >
              {loading ? "Sending..." : t("booking.button")}
            </motion.button>

          </div>

        </motion.div>

      </div>

    </section>

  );

}


export default TourBooking;
