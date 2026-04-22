using Microsoft.AspNetCore.Mvc;
using p3Ext.Models;

namespace p3Ext.Controllers
{
    public class UserController : Controller
    {
        private readonly ApplicationDbContext _context;

        public UserController(ApplicationDbContext context)
        {
            _context = context;
        }
        public IActionResult Register()
        {
            return View();
        }


        [HttpPost]
        public IActionResult Register(User user)
        {
            if (ModelState.IsValid)
            {
                _context.users.Add(user);
                _context.SaveChanges();
            }

            return RedirectToAction("Login", "user");
        }

        public IActionResult Login()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Login(string email, string password)
        {
            var user = _context.users.FirstOrDefault(x=> x.Email == email && x.Password == password);
            
            if(user != null)
            {
                //get user
                HttpContext.Session.SetString("user", user.Email);
                return RedirectToAction("Index", "ProductDetaileds");
            }
            else
            {
                ViewBag.message = "Invalid Login check email password";
                return View();
            }
        }

        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            return RedirectToAction("Login");
        }
    }
}
