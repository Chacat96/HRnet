import Input from '../components/Input';
import Select from '../components/Select';
import states from '../data/states';
import '../styles/css/Home.css';
import { useState } from 'react';
import Modal from '../components/Modal';
import { useEmployees } from '../context/EmployeeContext';
import CustomSelect from 'react-floating-select';
import 'react-floating-select/dist/react-floating-select.css';
import DateInput from '../components/Date';

const Home = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        startDate: "",
        street: "",
        city: "",
        state: "",
        zipCode: "",
        department: ""
    });    
    
    const [modal, setModal] = useState({
        isOpen: false,
        message: ""
    });
    const { addEmployee } = useEmployees();

    // Handle form changes for all inputs
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
          ...prev,
          [name]: value
        }));
    };

    // Validate required fields before submitting employee to context
    const validateForm = () => {
        const requiredFields = [
            "firstName", "lastName", "dateOfBirth", "startDate",
            "street", "city", "state", "zipCode", "department"
        ];
      
        const emptyFields = requiredFields.filter(
          (field) => !formData[field]
        );
      
        if (emptyFields.length > 0) {
          return emptyFields;
        }
      
        return null;
      };
      
      // Handle form submission
      const handleSubmit = (e) => {
        e.preventDefault();
      
        const errors = validateForm();
      
        if (errors) {
          setModal({
            isOpen: true,
            message: errors
          });
          return;
        }
      
        addEmployee(formData);
      
        setModal({
          isOpen: true,
          message: "Employee Created!"
        });
      
        setFormData({
          firstName: "",
          lastName: "",
          dateOfBirth: "",
          startDate: "",
          street: "",
          city: "",
          state: "",
          zipCode: "",
          department: ""
        });
      };
      
    return (
        <main className='home'>
            <header className='home__header'>
                <h1>HRnet</h1> 
                <a href="/employees">View current employees</a>
            </header>
            

            <div className="home__containerHome">
               
                <h2>Create employee</h2>

                <form 
                    action="" 
                    className='home__containerHome__form' 
                    onSubmit={handleSubmit}
                >
                    <div className='home__containerHome__form__container'>
                        <div className='home__containerHome__form__container__box'>
                            <Input 
                                label="First name" 
                                type="text" 
                                name="firstName" 
                                placeholder="First name"
                                value={formData.firstName}
                                onChange={handleChange}
                            />
                            <Input 
                                label="Last name" 
                                type="text" 
                                name="lastName" 
                                placeholder="Last name"
                                value={formData.lastName}
                                onChange={handleChange}
                            />
                        </div>
                        <div className='home__containerHome__form__container__box'>
                            <DateInput 
                                label="Date of Birth" 
                                type="date" 
                                name="dateOfBirth" 
                                placeholder="Date of birth"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                            />
                            <DateInput 
                                label="Start Date" 
                                type="date" 
                                name="startDate" 
                                placeholder="Start Date"
                                value={formData.startDate}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    
                    <div className="home__containerHome__adress" data-label="Address">
                        <div className='home__containerHome__adress__box'>
                            <Input 
                                label="Street" 
                                type="text" 
                                name="street" 
                                value={formData.street}
                                onChange={handleChange}
                            />
                            <Input 
                                label="City" 
                                type="text" 
                                name="city" 
                                value={formData.city}
                                onChange={handleChange}
                            />
                        </div>

                        <div className='home__containerHome__adress__box'>
                            <CustomSelect
                                label="State"
                                name="state"
                                options={states}
                                value={formData.state}
                                onChange={handleChange}
                            />
                            <Input 
                                label="Zip Code" 
                                type="number" 
                                name="zipCode"
                                value={formData.zipCode}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <CustomSelect
                        className='departement-select'
                        label="Department"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        options={["Sales", "Marketing", "Engineering", "Human Resources", "Legal"]}
                    />

                    <button className='home__containerHome__form__button'>Save</button>
                </form>
            </div>
            <Modal
                isOpen={modal.isOpen}
                message={modal.message}
                onClose={() => setModal({ isOpen: false, message: "" })}
                autoCloseDelay={30000}
            />

        </main>
    )
}

export default Home;