import { useState, useRef } from "react";
import SimpleReactValidator from "simple-react-validator";
import { db, auth } from "./firebase";

import {
  collection,
  addDoc
} from "firebase/firestore";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

function App() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [emailAuth, setEmailAuth] = useState("");
  const [passwordAuth, setPasswordAuth] = useState("");

  const [, forceUpdate] = useState();

  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: "Este campo es obligatorio.",
        email: "Correo inválido."
      }
    })
  );

  const guardar = async () => {

    if (validator.current.allValid()) {

      await addDoc(
        collection(db, "contactos"),
        {
          nombre,
          correo,
          mensaje
        }
      );

      alert("Contacto guardado");

      setNombre("");
      setCorreo("");
      setMensaje("");

    } else {

      validator.current.showMessages();
      forceUpdate({});
    }
  };

  const registrarUsuario = async () => {
    try {

      await createUserWithEmailAndPassword(
        auth,
        emailAuth,
        passwordAuth
      );

      alert("Usuario registrado");

    } catch (error) {

      alert(error.message);

    }
  };

  const iniciarSesion = async () => {
    try {

      await signInWithEmailAndPassword(
        auth,
        emailAuth,
        passwordAuth
      );

      alert("Sesión iniciada");

    } catch (error) {

      alert(error.message);

    }
  };

  const cerrarSesion = async () => {

    await signOut(auth);

    alert("Sesión cerrada");
  };

  return (
    <div className="container mt-5">

      <div className="row">

        <div className="col-md-6">

          <h1 className="mb-4">
            Formulario de Contacto
          </h1>

          <input
            type="text"
            className="form-control"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
          />

          <div className="text-danger">
            {
              validator.current.message(
                "nombre",
                nombre,
                "required"
              )
            }
          </div>

          <br />

          <input
            type="email"
            className="form-control"
            placeholder="Correo"
            value={correo}
            onChange={(e) =>
              setCorreo(e.target.value)
            }
          />

          <div className="text-danger">
            {
              validator.current.message(
                "correo",
                correo,
                "required|email"
              )
            }
          </div>

          <br />

          <textarea
            className="form-control"
            placeholder="Mensaje"
            value={mensaje}
            onChange={(e) =>
              setMensaje(e.target.value)
            }
          />

          <div className="text-danger">
            {
              validator.current.message(
                "mensaje",
                mensaje,
                "required"
              )
            }
          </div>

          <br />

          <button
            className="btn btn-primary"
            onClick={guardar}
          >
            Guardar
          </button>

          <hr />

          <h2>
            Firebase Authentication
          </h2>

          <input
            type="email"
            className="form-control"
            placeholder="Correo usuario"
            value={emailAuth}
            onChange={(e) =>
              setEmailAuth(e.target.value)
            }
          />

          <br />

          <input
            type="password"
            className="form-control"
            placeholder="Contraseña"
            value={passwordAuth}
            onChange={(e) =>
              setPasswordAuth(e.target.value)
            }
          />

          <br />

          <button
            className="btn btn-success me-2"
            onClick={registrarUsuario}
          >
            Registrar
          </button>

          <button
            className="btn btn-primary me-2"
            onClick={iniciarSesion}
          >
            Login
          </button>

          <button
            className="btn btn-danger"
            onClick={cerrarSesion}
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;