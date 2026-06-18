import react, { useActionState } from "react";
import image from '../../assets/home.jpg'

import './home.css'
import About from "../about/about";

 const Home = () => {

    // const [formData, setFormData] = useState({
    //     email: '',
    //     password: ''
    // })

    // const formChange = (e) => {
    //     const { name, value } = e.target
    //     setFormData({
    //         ...formData,
    //         [name]: value
    //     })
    // }


    // const formSubmit = (e) => {
    //     e.preventDefault();
    //     console.log(formData);
    //     setFormData({
    //         email: '',
    //         password: ''
    //     })

    // }

    return (
        <>
            <div style={{ display: 'flex' }}>

                <span className="body-image">

                    <img src={image} alt="office-pic" />

                </span>

                <section>

                    <h1>We are full services</h1>
                    <h1 className="digital">Digital Marketing Agency</h1>
                    <h2>Welcome to the Digital Impacts</h2>

                    <hr className="line" />

                    <p>
                        We partner with our clients with a team of professionals, we are able to provide <br />
                        the best on our side. We strive to be leaders in digital marketing services worldwide <br />
                        by revolutionizing the industry and setting new standards of professionalism and success.
                    </p>
                    <div>
                        <button className="btn2">Message Us Now</button>
                    </div>

                </section>
            </div>



            <services />
            <About />
            <portfalio />


             
            {/* <Home />

            <center><h1>Form handing</h1></center>

            <form className="form" onSubmit={formSubmit}>

                <label htmlFor="name">Email:</label>
                <input type="email" name="email" value={formData.email} onChange={formChange} />
                <label htmlFor="password">password:</label>
                <input type="password" name="password" value={formData.password} onChange={formChange} />
                <button type="submit">submit</button>
            </form> */}

        </>
    )
}
export default Home;