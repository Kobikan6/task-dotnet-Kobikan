using Microsoft.AspNetCore.Mvc;
using InventoryAPI.Models;
using InventoryAPI.Services;

namespace InventoryAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly DataService _dataService = new();

        [HttpGet]
        public IActionResult Get() => Ok(_dataService.LoadData().Categories);

        [HttpPost]
        public IActionResult Post([FromBody] Category category)
        {
            var data = _dataService.LoadData();
            category.Id = data.Categories.Count > 0 ? data.Categories.Max(c => c.Id) + 1 : 1;
            data.Categories.Add(category);
            _dataService.SaveData(data);
            return Ok(category);
        }

        [HttpPut("{id}")]
        public IActionResult Put(int id, [FromBody] Category updated)
        {
            var data = _dataService.LoadData();
            var category = data.Categories.FirstOrDefault(c => c.Id == id);
            if (category == null) return NotFound();

            category.Name = updated.Name;
            _dataService.SaveData(data);
            return Ok(category);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var data = _dataService.LoadData();
            data.Categories.RemoveAll(c => c.Id == id);
            _dataService.SaveData(data);
            return Ok();
        }
    }
}
