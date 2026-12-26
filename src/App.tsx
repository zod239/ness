import './App.css'
import video1 from './assets/ride_1.mp4'
import video2 from './assets/ride_2.mp4'

function App() {

  return (
    <>
            <br/>
            <br/>
            <br/>
        <h2 style={{paddingTop: '30px'}}>super smash bros</h2>
        <p>earthbound: boy witch Ness</p>
        <br/>
        <br/>
      <video width="400" height='300' controls>
          <source src={video1} type="video/mp4"/>
          Your browser does not support HTML video.
        </video>
        <br/>
        <br/>
        <br/>
      <video width="400" height='300' controls>
          <source src={video2} type="video/mp4"/>
          Your browser does not support HTML video.
        </video>
    </>
  )
}

export default App
