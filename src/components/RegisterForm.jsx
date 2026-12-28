import { useState } from "react";
import Button from "./Button";

function RegisterForm({ isDarkMode }) {
  // 1. حالات حقول النموذج (Controlled Components)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    country: "",
    gender: "",
    skills: [],
    about: "",
  });

  // 2. حالة الأخطاء وحالة نجاح الإرسال
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 3. دالة موحدة (handleChange) لمعالجة الحقول النصية، الأرقام، Select، Radio، Textarea
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // إزالة رسالة الخطأ الخاصة بهذا الحقل بمجرد تعديله
    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
      }));
    }
  };

  // 4. دالة معالجة مربعات الاختيار المتعددة (Checkbox) للمهارات
  const handleSkillChange = (event) => {
    const { value, checked } = event.target;

    setFormData((prevData) => {
      const updatedSkills = checked
        ? [...prevData.skills, value]
        : prevData.skills.filter((skill) => skill !== value);

      return {
        ...prevData,
        skills: updatedSkills,
      };
    });

    // إزالة خطأ المهارات عند اختيار مهارة
    if (errors.skills) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        skills: "",
      }));
    }
  };

  // 5. التحقق من صحة المدخلات (Validation)
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    }
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    if (!formData.age || Number(formData.age) < 18) {
      newErrors.age = "Age must be at least 18.";
    }
    if (!formData.country) {
      newErrors.country = "Please select a country.";
    }
    if (!formData.gender) {
      newErrors.gender = "Please select your gender.";
    }
    if (formData.skills.length === 0) {
      newErrors.skills = "Please select at least one skill.";
    }

    return newErrors;
  };

  // 6. معالجة إرسال النموذج (onSubmit)
  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
    } else {
      setErrors({});
      setIsSubmitted(true);
    }
  };

  // 7. دالة إعادة تعيين النموذج بالكامل (handleReset)
  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      age: "",
      country: "",
      gender: "",
      skills: [],
      about: "",
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const availableSkills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <div className={`register-card ${isDarkMode ? "dark" : "light"}`}>
      <h2>User Registration</h2>

      {/* رسالة النجاح تظهر فقط بعد الإرسال الصحيح */}
      {isSubmitted && (
        <div className="success-banner">
          Form submitted successfully
        </div>
      )}

      <form onSubmit={handleSubmit} className="register-form" noValidate>
        {/* Name */}
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password">Password *</label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Minimum 6 characters"
          />
          {errors.password && <span className="error-msg">{errors.password}</span>}
        </div>

        {/* Age */}
        <div className="form-group">
          <label htmlFor="age">Age *</label>
          <input
            id="age"
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="18 or older"
          />
          {errors.age && <span className="error-msg">{errors.age}</span>}
        </div>

        {/* Country (Select) */}
        <div className="form-group">
          <label htmlFor="country">Country *</label>
          <select
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
          >
            <option value="">-- Select a Country --</option>
            <option value="Kazakhstan">Kazakhstan</option>
            <option value="Iraq">Iraq</option>
            <option value="UAE">UAE</option>
            <option value="USA">USA</option>
            <option value="Germany">Germany</option>
          </select>
          {errors.country && <span className="error-msg">{errors.country}</span>}
        </div>

        {/* Gender (Radio) */}
        <div className="form-group">
          <label>Gender *</label>
          <div className="options-row">
            <label className="inline-label">
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={formData.gender === "Male"}
                onChange={handleChange}
              />
              Male
            </label>
            <label className="inline-label">
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={formData.gender === "Female"}
                onChange={handleChange}
              />
              Female
            </label>
          </div>
          {errors.gender && <span className="error-msg">{errors.gender}</span>}
        </div>

        {/* Skills (Checkbox) */}
        <div className="form-group">
          <label>Skills *</label>
          <div className="options-row">
            {availableSkills.map((skill) => (
              <label key={skill} className="inline-label">
                <input
                  type="checkbox"
                  name="skills"
                  value={skill}
                  checked={formData.skills.includes(skill)}
                  onChange={handleSkillChange}
                />
                {skill}
              </label>
            ))}
          </div>
          {errors.skills && <span className="error-msg">{errors.skills}</span>}
        </div>

        {/* About (Textarea) */}
        <div className="form-group">
          <label htmlFor="about">About</label>
          <textarea
            id="about"
            name="about"
            rows="4"
            value={formData.about}
            onChange={handleChange}
            placeholder="Tell us about yourself..."
          />
        </div>

        {/* أزرار الإرسال والتصفير قبل الإرسال */}
        <div className="form-actions">
          <Button text="Register" variant="primary" type="submit" />
          <Button text="Reset" variant="outline" type="button" onClick={handleReset} />
        </div>
      </form>

      {/* كتلة بيانات المستخدم تظهر فقط بعد الإرسال الناجح */}
      {isSubmitted && (
        <div className="user-data-box">
          <h3>User Data</h3>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Password:</strong> {"•".repeat(formData.password.length)}</p>
          <p><strong>Age:</strong> {formData.age}</p>
          <p><strong>Country:</strong> {formData.country}</p>
          <p><strong>Gender:</strong> {formData.gender}</p>
          <p><strong>Skills:</strong> {formData.skills.join(", ")}</p>
          <p><strong>About:</strong> {formData.about || "Not specified"}</p>

          <div style={{ marginTop: "16px" }}>
            <Button text="Clear Form" variant="secondary" type="button" onClick={handleReset} />
          </div>
        </div>
      )}
    </div>
  );
}

export default RegisterForm;