using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.DotNet.Scaffolding.Shared.Messaging;
using StudentRegestration.api.Model;
namespace StudentRegestration.api.Controllers
{
    [ApiController]
    [Route("api")]
    [EnableCors("allowCors")]
    public class StudentController : ControllerBase
    {
        private readonly StudentDbContext _context;

        public StudentController(StudentDbContext context)
        {
            _context = context;
        }

        [HttpPost("CreateNewUser")]
        public IActionResult CreateUser(User obj) 
        { 
            var userExitsWithEmail = _context.Users.SingleOrDefault(x => x.emailId == obj.emailId);
            if (userExitsWithEmail == null)
            {
                _context.Users.Add(obj);
                _context.SaveChanges();
                return Created("User created successfully", obj);
            } else {

                return BadRequest("User with this email already exists.");
            }
        }


        [HttpPost("Login")]
        public IActionResult Login(UserLogin obj)
        {
            var user = _context.Users.SingleOrDefault(x => x.emailId == obj.emailId && x.Password == obj.Password);
            if (user == null)
            {
                return StatusCode(401, "Invalid email or password.");

            }
            else 
            {
                return StatusCode(200, "Login successful.");
            }
        }

        [HttpGet("GetUsers")]
        public IActionResult GetUsers() 
        {
            var list = _context.Users.ToList();
            return Ok(list);
        }
    }
}
