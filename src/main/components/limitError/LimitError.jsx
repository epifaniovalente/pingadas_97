import { Component } from "react";

export class LimitError extends Component {
  constructor(props) {
    super(props)
    this.state={hasError:false, error:null}
  }

  static getDerivedStateFromError(error){
    return{hasError:true, error}
  }

  render(){
    if (this.state.hasError) {
      return(
        <article>
          <p className="">Algo deu errado!</p>
          <p className="">{this.state.error}</p>
        </article>
      )
    }
    return this.props.children
  }
}