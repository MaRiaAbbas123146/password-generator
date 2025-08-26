import { useState, useCallbacks, useEffect, useRef } from 'react'



function App() {

  //hook 1
  const [length, setlength] = useState(8)
  const [numberAllow, setnumberAllow] = useState(false)
  const [charecterAllow, setCharecterAllow] = useState(false)
  const [password, setPassword] = useState("")

  //hook 3 ->useRef
  const passwordRef = useRef(null)

  const passwordGenerator = useCallbacks(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllow) str += "0123456789"
    if (charecterAllow) str += "!@#$%^&*(){}~/\`"

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char) //concatenate the string

    }
  },
    [numberAllow, charecterAllow, length]//dependencies->use for optimization->apni memory/cache mn rakho
  )
  const copyPassword = useCallbacks(() => {
    passwordRef.current?.select();// yh user ko batata h k kia copy ho rha h ->highlight the text
    passwordRef.current?.setSelectionRange(0, 101); //(0,3) yh srf itni(3) range ki value select kry ga
    window.navigator.clipboard.writeText(password)
  }, [password])


  //hook 2
  useEffect(() => {
    passwordGenerator()
  }, [numberAllow, charecterAllow, length, passwordGenerator]//dependencies->if any changing re run it
  )

  return (
    <>

      <div className='w-full max-w-md shadow-md mx-auto rounded-lg px-4 my-8 text-orange-500 bg-gray-700'>
        test
        <h1 className='text-4xl text-center text-white my-3'>
          Password Generator
        </h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input
            type="text"
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='password'
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPassword()}
            className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>
            copy
          </button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { (e.target.value) }}
            />
            <label >length:{length}</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
