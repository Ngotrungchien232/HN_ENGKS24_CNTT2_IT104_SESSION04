"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// viet ham chinh
function handleUnionType(value) {
    if (typeof value === "string") {
        alert(`${value.length} ky tu `);
    }
    else {
        if (value % 2 === 0) {
            alert("day la so chan");
        }
        else {
            alert("day la so le");
        }
    }
}
// goi ham va truyen du lieu vao trong ham
handleUnionType("ngotrungchien232");
handleUnionType(10);
handleUnionType(7);
//# sourceMappingURL=CNTT2_IT104_Session04_Ex04.js.map