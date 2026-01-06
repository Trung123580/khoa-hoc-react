'use client'
import React, { Fragment, useState } from 'react'
import Buoi3 from './buoi-3/Buoi3'

const data = [
  { label: 1, id: 1 },
  { label: 1, id: 2 },
  { label: 1, id: 3 },
  { label: 1, id: 4 },
  { label: 1, id: 5 },
  { label: 1, id: 6 },
]

const Mapdata = () => {
  // đặt tên components chữ cái đầu viết hoa
  return (
    <div>
      {/* {data.map((item) => {
      console.log('callback');
      // khi map phải luôn dùng key
      // key phân biệt không được trùng nhau
      return <li key={item.id}>{item.label}</li>
    })} */}
      {data.map((item) => {
        // khi map phải luôn dùng key
        // key phân biệt không được trùng nhau

        return (
          <li key={item.id} className='li'>
            {item.label}
            <a target='_blank' href='https://fullstack.edu.vn/courses/reactjs'>
              https://fullstack.edu.vn/courses/reactjs
            </a>
          </li>
        )
        // return React.createElement('li', {
        //   className: 'li'
        // },
        //   item.label + '123123',
        //   React.createElement('a', {
        //     target: '_blank',
        //     href: 'https://fullstack.edu.vn/courses/reactjs'
        //   }, 'https://fullstack.edu.vn/courses/reactjs',

        //   )
        // )
      })}
      {/* {data.map((item) => {
      // khi map phải luôn dùng key
      // key phân biệt không được trùng nhau
      return <li key={item.id}>{item.label}</li>
    })} */}
    </div>
  )
}

export default function Home() {
  const [key, setKey] = useState('asdasd')

  return (
    // <div>
    //   <button
    //     type=''
    //     onClick={() => {
    //       setKey('wqeaslkdaskld')
    //     }}>
    //     click
    //   </button>
    //   default asdasd mới wqeaslkdaskld = key // nếu iko truyền key mặc định nó tự gắn 1
    //   giá trị ngẫu nhiên
    //   <Mapdata key={'askdjasnjkdasdhhh'} /> // default === mới
    // </div>
    <Fragment>
      <Buoi3 />
      <Buoi3 />
    </Fragment>
  )
}
