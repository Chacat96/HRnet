import Input from '../components/Input';
import Select from '../components/Select';
import states from '../data/states';
import '../styles/css/Home.css';

const Home = () => {
    return (
        <main className='home'>
            <header className='home__header'>
                <h1>HRnet</h1> 
                <a href="/employees">View current employees</a>
            </header>
            

            <div className="home__containerHome">
               
                <h2>Create employee</h2>

                <form action="" className='home__containerHome__form'>
                    <div className='home__containerHome__form__container'>
                        <div className='home__containerHome__form__container__box'>
                            <Input label="First name" type="text" name="first_name" placeholder="First name"/>
                            <Input label="Last name" type="text" name="last_name" placeholder="Last name"/>
                        </div>
                        <div className='home__containerHome__form__container__box'>
                            <Input label="Date of Birth" type="date" name="dateOfBirth" placeholder="Date of birth"/>
                            <Input label="Start Date" type="date" name="dateStart" placeholder="Start Date"/>
                        </div>
                    </div>
                    
                    <div className="home__containerHome__adress" data-label="Address">
                        <div className='home__containerHome__adress__box'>
                            <Input label="Street" type="text" name="street" />
                            <Input label="City" type="text" name="city" />
                        </div>

                        <div className='home__containerHome__adress__box'>
                            <Select
                            label="State"
                            name="state"
                            options={states}
                            />
                            <Input label="Zip Code" type="text" name="zipcode" />
                        </div>

                    </div>

                    <Select
                        className='departement-select'
                        label="Department"
                        name="department"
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
        </main>
    )
}

export default Home;