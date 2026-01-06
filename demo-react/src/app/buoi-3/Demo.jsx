import React, { useEffect } from 'react'

const Demo = () => {
  useEffect(() => {
    const handleScroll = () => {
      console.log('scrolling...')
    }

    let time = setTimeout(() => {
      console.log('wait 3s')
      // cần 3s tính toán song
    }, 3000)

    let timeInterval = setInterval(() => {
      console.log('log every 2s')
    }, 2000)

    window.addEventListener('scroll', handleScroll)
    // => lắng nghe sự scroll
    // lần đầu tiền 2 ban đầu, 2 thằng => 4 thằng
    // setTimeout, setInterval => memory bộ nhớ trình duyệt, của máy
    // => rò rỉ bộ nhớ => trình duyệt bị chậm, đơ => tắt tab
    // cleanup => dọn dẹp
    return () => {
      window.removeEventListener('scroll', handleScroll)
      // console.log('cleanupasdasdasds')
      // !!time && clearTimeout(time)
      // !!timeInterval && clearInterval(timeInterval)
    }
  }, [])

  return <div>Demo</div>
}

export default Demo
