// import "./profile.scss";

// export default function Avatar({ src, alt }) {
//   return (
//     <div>
//       <form>
//         <label className="custom-file-upload">
//           <div className="img-wrap">
//             <img
//               className="avatar-img"
//               htmlFor="photo-upload"
//               src={src}
//               alt={alt}
//             />
//           </div>
//         </label>
//       </form>
//     </div>
//   );
// }

// function ImgUpload({ onChange, src, disabled, uploaded }) {
//   return (
//     <label
//       htmlFor="photo-upload"
//       className={
//         disabled ? "custom-file-upload" : "custom-file-upload img-disabled"
//       }
//     >
//       <div className="img-wrap">
//         <img className="avatar-img" htmlFor="photo-upload" src={src} alt="" />
//         <div className="upload-icon">
//           <i
//             className={uploaded ? "hidden" : "pi pi-upload"}
//             style={{ fontSize: "1.5em" }}
//           >
//             Upload Image
//           </i>
//         </div>
//       </div>
//       <input id="photo-upload" type="file" onChange={onChange} />
//     </label>
//   );
// }

// export function Edit({ src, onImageUpload, disabled, uploaded }) {
//   return (
//     <>
//       <form>
//         <ImgUpload
//           src={src}
//           onChange={(e) => onImageUpload(e)}
//           disabled={disabled}
//           uploaded={uploaded}
//         />
//       </form>
//     </>
//   );
// }
