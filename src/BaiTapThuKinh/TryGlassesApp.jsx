import React, { Component } from "react";
import dataGlasses from "./dataGlasses.json";
import Model from "./Model";
import GlassesList from "./GlassesList";
import "./TryGlasses.css";

export default class TryGlassesApp extends Component {
  // STATE: chỉ lưu thứ thay đổi trên giao diện -> kính đang được chọn
  state = {
    glassesSelected: null, // null = chưa chọn kính nào
  };

  // Hàm đổi kính: truyền xuống GlassesList, được gọi khi bấm vào 1 kính
  changeGlasses = (glasses) => {
    this.setState({ glassesSelected: glasses });
  };

  render() {
    const bg = `${process.env.PUBLIC_URL}/glassesImage/background.jpg`;
    return (
      <div className="tg-app" style={{ backgroundImage: `url(${bg})` }}>
        <div className="tg-overlay">
          <h3 className="tg-title">TRY GLASSES APP ONLINE</h3>

          <div className="container">
            <div className="row justify-content-center mt-4">
              {/* Người mẫu bên trái: có kính (phụ thuộc state) */}
              <div className="col-6 d-flex justify-content-center">
                <Model glasses={this.state.glassesSelected} />
              </div>
              {/* Người mẫu bên phải: không kính (giữ nguyên) */}
              <div className="col-6 d-flex justify-content-center">
                <Model />
              </div>
            </div>

            <GlassesList
              data={dataGlasses}
              glassesSelected={this.state.glassesSelected}
              changeGlasses={this.changeGlasses}
            />
          </div>
        </div>
      </div>
    );
  }
}
