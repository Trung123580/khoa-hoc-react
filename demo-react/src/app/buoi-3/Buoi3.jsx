import { useEffect, useState } from 'react'
import Demo from './Demo'

const a = [2, 3, 4, 5, 6] // = 20
const b = [2, 3, 5, , 123123, 23] // = 20

const radios = [
  { id: 'radio1', label: 'radio1' },
  { id: 'radio2', label: 'radio2' },
  { id: 'radio3', label: 'radio3' },
]

const Buoi3 = () => {
  // useState => luôn để trên đầu function component
  const [tab, setTab] = useState(1)
  const [isShow, setIsShow] = useState(false)
  const [count, setCount] = useState(0)

  const [list, setList] = useState(a)

  // ===> rerender => component function chạy lại từ đầu
  // mỗi lần component function chạy lại từ đầu => biến local được khai báo lại từ đầu
  // biến local ko lưu trạng thái giữa các lần rerender
  // useState => lưu trạng thái giữa các lần rerender

  const total = a.reduce((acc, curr) => {
    return acc + curr
  }, 100)

  //  useEffect => 4 dạng
  // dang 1: luôn chạy lại khi rerender
  useEffect(() => {
    console.log('useEffect chạy sau khi component render xong')
  })

  // dang 2: chỉ chạy 1 lần sau khi component render lần đầu
  useEffect(() => {
    console.log('chạy 1 lần sau khi component render lần đầu')
  }, [])
  // dang 3: chỉ chạy lại khi biến phụ thuộc thay đổi
  useEffect(() => {
    console.log('call api', count)
  }, [count])
  // dang 4: cleanup
  // useEffect(() => {
  //   return () => {
  //     console.log('cleanup')
  //   }
  // }, [])

  // 0 set = 10 click lan 2 => 10 set 10 => value ko thay đổi
  // count => count state => khi value nó thay đổi
  // dùng cơ chế so sánh === => thay đổi thì useEffect chạy lại
  console.log('call', total)

  // const [so1, so2] = a

  // console.log({ so1, so2 })

  // call api => menu => ko dùng menu khác
  // isShow ===> default value = false
  // count ===> default value = 0
  // ko truyền default count === undefined
  // console.log({ list })
  // typescript
  const handleClick = () => {
    // count === 0
    // setCount(count + 10)

    // 10
    // setCount(count + 10)
    // setCount(count + 10)
    // setCount(count + 10)
    //  setCount 4 lần = 10

    // setCount((prev) => prev + 10)
    // setCount((prev) => prev + 10)
    // setCount((prev) => prev + 10)
    if (count === 10) {
      setCount(0)
      return
    }
    setCount(10)
    // => 40

    // string + number = string
    // 0 + 1  = count + 1

    // const filteredList = b.filter((item) => item !== 4)
    // setList(filteredList)
    // setList((prev) => prev.filter((item) => item !== 4))
    // console.log({ filteredList })

    // => danh sách menu => list các món ăn
    // b => menu khác
    // a => menu hiện tại
  }

  const sum = (a, b) => {
    return a + b
  }

  // console.log('false', !false)
  // console.log('asd', !!'')
  // => ! => false => true ||||| true => false
  // => !! => false => true => false

  // {} [] địa chỉ ô nhớ => truthy

  const [input, setInput] = useState('')
  console.log({ input: '2' })

  const [listPost, setListPost] = useState([])
  // dangg 2
  // fetch('https://jsonplaceholder.typicode.com/posts')
  //     .then((response) => response.json())
  //     .then((json) => {
  //       // json = [danh sach] => array => lưu địa chỉ ô nhớ
  //       listPost === json // false
  //       1 === 2 // false
  //       setListPost(json)
  //     }) => chay truoc DOM render

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => response.json())
      .then((json) => {
        // json = [danh sach] => array => lưu địa chỉ ô nhớ
        listPost === json // false
        1 === 2 // false
        setListPost(json) // luôn set 1 ô nhớ mới
        // ô nhớ lưu theo memory
      })
    // chay sau khi DOM render xong
  }, [])
  console.log('asdasd', typeof listPost)
  const [checkList, setCheckList] = useState([])
  console.log({ checkList })

  // json = [danh sach] => array => lưu địa chỉ ô nhớ
  //       listPost === json // false
  //       1 === 2 // false
  return (
    <div>
      {/* <button onClick={handleClick}>click</button> */}
      {/* <div>tong : {sum(count, 20)}</div> */}
      {/* <div>total: {total}</div> */}
      {/* <div>asd:{count}</div> */}
      {/* <button onClick={() => setIsShow(!isShow)}>Toggle</button> */}
      {isShow && <Demo />}
      {/* <br /> */}
      {/* {`sdsa:: ${isShow}`} */}
      {/* 
      <div>
        <button onClick={() => setCurrentTab(<Demo key={1} />)}>tab1</button>
        <button onClick={() => setCurrentTab(<Demo2 key={2} />)}>tab2</button>
      </div>

      <div>{currentTab}</div> */}

      {/* <ul>
        {list.map((item, index, array) => {
          return <li key={index}>{item}</li>
        })}
      </ul> */}
      {/* {!!count && <Demo />} */}

      <h1>two-way binding</h1>
      <input type='text' value={input} onChange={(e) => setInput(e.target.value)} />

      <div>
        {/* <div>
          <input type='radio' id='radio1' name='radio' />
          <label htmlFor='radio1'>radio1</label>
        </div>
        <div>
          <input type='radio' id='radio2' name='radio' />
          <label htmlFor='radio2'>radio2</label>
        </div>
        <div>
          <input type='radio' id='radio3' name='radio' />
          <label htmlFor='radio3'>radio3</label>
        </div> */}
        {radios.map((item) => (
          <div key={item.id}>
            <input
              type='checkbox'
              checked={checkList.includes(item.id)}
              id={item.id}
              name='radio'
              onChange={() =>
                setCheckList((prev) => {
                  if (prev.includes(item.id)) {
                    // bỏ chọn
                    // radio1 !== radio1
                    // radio1 === radio1
                    return prev.filter((i) => i !== item.id)
                  }

                  return [...prev, item.id]
                  // radio1, bảo lưu, thêm radio2
                })
              }
            />
            <label htmlFor={item.id}>{item.label}</label>
          </div>
        ))}
      </div>

      {/* <ul>
        {listPost.map((item, index, array) => {
          return <li key={index}>{item.title}</li>
        })}
      </ul> */}
    </div>
  )
}

export default Buoi3
