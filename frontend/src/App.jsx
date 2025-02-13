import { React, useEffect, useState } from 'react';
import "prismjs/themes/prism-tomorrow.css";
import prism from "prismjs";
import Editor from "react-simple-code-editor";
import axios from 'axios';
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import("highlight.js/styles/github-dark.css");


const App = () => {

  const [code, setCode] = useState(`function sum(){return 1+1}`);
  const [review, setReview] = useState(``);



  useEffect(() => {
    prism.highlightAll();
  }, []);

  async function reviewCode() {

    const response = await axios.post('http://localhost:3000/ai/get-review', { code })

    setReview(response.data);

  }

  return (
    <>
      <main className='flex max-h-screen w-[100%] p-2 gap-4'>
        <div className='left h-[97vh] basis-[50%] bg-black relative rounded-md'>
          <div className='code h-[100%] w-full overflow-auto p-2'>
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages.javascript, 'javascript')}
              padding={10}
              style={{
                fontFamily: '"Fira Mono",monospace',
                fontSize: "16",
                lineHeight: "1.6",
                wordWrap: "normal",
                borderRadius: "5px",
                height: '100%',
                width: '100%'
              }}
            />
          </div>
          <button
            onClick={reviewCode}
            className='review absolute bottom-[2rem] right-[2rem] text-black px-[2rem] py-[0.5rem] rounded-md bg-[rgb(219,219,255)] font-medium cursor-pointer select-none'>Review</button>
        </div>
        <div className='right h-[97vh] text-white font-medium text-md basis-[50%] p-2 bg-[#343434] rounded-md overflow-auto'>
          <Markdown rehypePlugins={[rehypeHighlight]}>
            {review}</Markdown>
        </div>
      </main>
    </>
  )
}

export default App
