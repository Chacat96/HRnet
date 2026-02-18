import Input from '../components/Input';
import Select from '../components/Select';
import states from '../data/states';
import '../styles/css/Home.css';
import { useState } from 'react';
import Modal from '../components/Modal';

const Home = () => {
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        dateOfBirth: "",
        dateStart: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        department: ""
    });
    
    const [modal, setModal] = useState({
        isOpen: false,
        message: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
          ...prev,
          [name]: value
        }));
    };

    const validateForm = () => {
        const requiredFields = [
          "first_name",
          "last_name",
          "dateOfBirth",
          "dateStart",
          "street",
          "city",
          "state",
          "zipcode",
          "department"
        ];
      
        const emptyFields = requiredFields.filter(
          (field) => !formData[field]
        );
      
        if (emptyFields.length > 0) {
          return emptyFields;
        }
      
        return null;
      };
      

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
      
        const employees = JSON.parse(localStorage.getItem("employees")) || [];
        localStorage.setItem(
          "employees",
          JSON.stringify([...employees, formData])
        );
      
        setModal({
          isOpen: true,
          message: "Employee Created!"
        });
      
        setFormData({
          first_name: "",
          last_name: "",
          dateOfBirth: "",
          dateStart: "",
          street: "",
          city: "",
          state: "",
          zipcode: "",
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
                                name="first_name" 
                                placeholder="First name"
                                value={formData.first_name}
                                onChange={handleChange}
                            />
                            <Input 
                                label="Last name" 
                                type="text" 
                                name="last_name" 
                                placeholder="Last name"
                                value={formData.last_name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className='home__containerHome__form__container__box'>
                            <Input 
                                label="Date of Birth" 
                                type="date" 
                                name="dateOfBirth" 
                                placeholder="Date of birth"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                            />
                            <Input 
                                label="Start Date" 
                                type="date" 
                                name="dateStart" 
                                placeholder="Start Date"
                                value={formData.dateStart}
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
                            <Select
                                label="State"
                                name="state"
                                options={states}
                                value={formData.state}
                                onChange={handleChange}
                            />
                            <Input 
                                label="Zip Code" 
                                type="text" 
                                name="zipcode"
                                value={formData.zipcode}
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <Select
                        className='departement-select'
                        label="Department"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        options={[
                            "Sales",
                            "Marketing",
                            "Engineering",
                            "Human Resources",
                            "Legal"
                        ]}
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