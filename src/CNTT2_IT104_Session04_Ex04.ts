// viet ham chinh
function handleUnionType(value: string | number): void {
  if (typeof value === "string") {
    alert(`${value.length} ky tu `);
  } else {
    if (value % 2 === 0) {
      alert("day la so chan");
    } else {
      alert("day la so le");
    }
  }
}

// goi ham va truyen du lieu vao trong ham
handleUnionType("ngotrungchien232");
handleUnionType(10);
handleUnionType(7);
