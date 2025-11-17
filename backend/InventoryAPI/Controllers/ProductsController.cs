using Microsoft.AspNetCore.Mvc;
using InventoryAPI.Models;
using InventoryAPI.Services;

namespace InventoryAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly DataService _dataService = new();

        [HttpGet]
        public IActionResult Get() => Ok(_dataService.LoadData().Products);

        [HttpPost]
        public IActionResult Post([FromBody] Product product)
        {
            var data = _dataService.LoadData();
            product.Id = data.Products.Count > 0 ? data.Products.Max(p => p.Id) + 1 : 1;
            data.Products.Add(product);
            _dataService.SaveData(data);
            return Ok(product);
        }

        [HttpPut("{id}")]
        public IActionResult Put(int id, [FromBody] Product updated)
        {
            var data = _dataService.LoadData();
            var product = data.Products.FirstOrDefault(p => p.Id == id);
            if (product == null) return NotFound();

            product.Name = updated.Name;
            product.Code = updated.Code;
            product.Category = updated.Category;
            product.Price = updated.Price;
            product.Stock = updated.Stock;
            product.IsActive = updated.IsActive;

            _dataService.SaveData(data);
            return Ok(product);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var data = _dataService.LoadData();
            var product = data.Products.FirstOrDefault(p => p.Id == id);
            if (product == null) return NotFound();

            data.Products.Remove(product);
            _dataService.SaveData(data);
            return Ok();
        }
    }
}
