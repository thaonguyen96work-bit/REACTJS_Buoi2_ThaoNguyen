import React, { Component } from "react";

// Danh sách kính bên dưới. Bấm vào kính nào -> gọi changeGlasses(kính đó)
export default class GlassesList extends Component {
  renderGlasses = () => {
    const { data, glassesSelected, changeGlasses } = this.props;

    return data.map((item) => {
      const isActive = glassesSelected && glassesSelected.id === item.id;
      return (
        <div className="col-2 mb-3" key={item.id}>
          <img
            className={`tg-thumb ${isActive ? "active" : ""}`}
            src={item.url}
            alt={item.name}
            onClick={() => changeGlasses(item)}
          />
        </div>
      );
    });
  };

  render() {
    return (
      <div className="tg-list">
        <div className="row">{this.renderGlasses()}</div>
      </div>
    );
  }
}
