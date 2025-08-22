//All inputs
var BookMarkNameInput = document.getElementById("BookMarkNme");
var BookMarkUrlInput = document.getElementById("BookMarkUrl");

var prodcutList = [];

//ADD PRODCUT FUNCTION
function addProduct() {
  var prodcut = {
    name: BookMarkNameInput.value,
    url: BookMarkUrlInput.value,
  };
  prodcutList.push(prodcut);
  console.log(prodcutList);
  Clear();
  Display();
}

//CLEAR FUNCTION
function Clear() {
  BookMarkNameInput.value = "";
  BookMarkUrlInput.value = "";
}

function Display() {
  var cartona = "";
  for (var i = 0; i < prodcutList.length; i++) {
    cartona += `<tbody>
        <tr>
          <td>1</td>
          <td>Ggogl</td>
          <td>
            <button class="btn btn-visit">
              <i class="fa fa-eye"></i> Visit
            </button>
          </td>
          <td>
            <button class="btn btn-delete">
              <i class="fa fa-trash"></i> Delete
            </button>
          </td>
        </tr>
      </tbody>`;
  }
  document.getElementById("myrow").innerHTML = cartona;
}
