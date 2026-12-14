import React, { Component } from "react";

// Hiển thị người mẫu. Nếu có props.glasses thì đeo kính + hiện thông tin
export default class Model extends Component {
  render() {
    const { glasses } = this.props;
    const modelImg = `${process.env.PUBLIC_URL}/glassesImage/model.jpg`;

    return (
      <div className="tg-model">
        <img className="tg-model-img" src={modelImg} alt="model" />

        {glasses && (
          <>
            <img className="tg-glasses" src={glasses.url} alt={glasses.name} />
            <div className="tg-info">
              <h6 className="tg-info-name">{glasses.name}</h6>
              <p className="tg-info-desc">
                {glasses.desc} <br />
                <b>${glasses.price}</b>
              </p>
            </div>
          </>
        )}
      </div>
    );
  }
}
