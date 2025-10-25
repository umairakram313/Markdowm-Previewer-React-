import React from "react";
import { marked } from "marked";

import './App.css';

marked.setOptions({
  breaks: true,
  
});

const renderer = new marked.Renderer();


class Previewer extends React.Component
{
  constructor(props)
  {
    super(props);
    this.state=
    {
      input: ''
    }
    this.handleChange=this.handleChange.bind(this);
  }
  
  handleChange(event)
  {
    this.setState(
    {
      input: event.target.value
    });
  }
   initialVal= `# Heading 1

## Heading 2

[Link to Google](https://www.google.com)

Inline code: \`console.log("Hello, world!");\`

Code block:

\`\`\`javascript
function greet() {
  console.log("Hello, world!");
}
\`\`\`

List:
- Item 1
- Item 2
- Item 3

Blockquote:
> Lorem ipsum dolor sit amet, consectetur adipiscing elit.

Image:
![Image](https://via.placeholder.com/150)

**Bolded Text**
`;

  
  componentDidMount()
  {
    this.setState({input:this.initialVal});
  }
  
  
  styeditor=
  {
    margin: 'auto',
    width:'80%',
    backgroundColor:'white',
    padding: '5px 10px',
    borderRadius: '10px'
  };
  styeditorHead=
  {
    fontFamily: 'Tahoma',
    textAlign: 'center',
    
  };
  styEditortext=
  {
    fontFamily:'Helvetica',
    width: '100%',
    height: '450px'
  };
  styPreview=
  {
    margin: 'auto',
    width:'100%',
    backgroundColor: 'white',
    padding: '5px 10px',
    borderRadius: '10px'
  };
  styPreviewHead=
  {
    fontFamily: 'Tahoma',
    textAlign: 'center'
  };
  styPreviewText=
  {
    fontFamily:'Helvetica',
    width: '100%',
    height: '450px',
    overflow: 'scroll'
  };
  hr=
  {
    width:"70%",
    backgroundColor:'#040424',
    paddingBotttom: '10px'
  };

  render()
  {
     
    return(
      <div>
        <div id="editordiv" style={this.styeditor}>
            <h1 style={this.styeditorHead}>Editor</h1>
          <hr style={this.hr}/>
          <textarea id="editor" defaultValue={this.initialVal} onChange={this.handleChange} style={this.styEditortext}></textarea>
         </div>
        <br/>
        <div id="previewArea" style={this.styPreview}>
          <h1 style={this.styPreviewHead}>Preview</h1>
          <hr style={this.hr}/>
          <div id="preview"  dangerouslySetInnerHTML={{__html: marked.parse(this.state.input)}} style={this.styPreviewText}/>
        </div>
      </div>
    );
  }
}


console.log(marked.parse('# p'));
export default Previewer;
