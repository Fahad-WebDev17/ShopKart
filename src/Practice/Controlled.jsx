
import React from 'react';
import { useForm } from 'react-hook-form';

function Controlled() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const onSubmit = (data) => {
        console.log(data);
    };

    return (

        <div>

            <form onSubmit={handleSubmit(onSubmit)}>

                <input
                    {...register("name", { required: true })}
                    placeholder="UserName"
                />

                {errors.name && <p>Name Is Required</p>}

                <input
                    {...register("email", { required: true })}
                    placeholder="Email"
                />

                {errors.email && <p>Email Is Required</p>}

                <input
                    type="password"
                    {...register("password", {
                        required: true,
                        minLength: 8
                    })}
                    placeholder="Password"
                />

                {errors.password?.type === "required" &&
                    <p>Password Is Required</p>
                }

                {errors.password?.type === "minLength" &&
                    <p>Minimum 8 Characters Are Required.</p>
                }

                <button type="submit">Submit</button>

            </form>

        </div>
    );
}

export default Controlled;
